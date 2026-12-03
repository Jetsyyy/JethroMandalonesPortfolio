import { useEffect, useRef } from 'react'
import { motion } from './motion'

/**
 * Full-screen drifting smoke (domain-warped fbm noise) in ash tones, lit from inside by ember-orange light.
 * Renders at reduced resolution for speed, swirls gently around the cursor, scrolls with the page,
 * pauses when the tab is hidden, and draws one still frame for reduced-motion users.
 * Returns nothing visible if WebGL is unavailable (the CSS fog in Galaxy still shows).
 */
const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`

const FRAG = `precision mediump float;
uniform vec2 res; uniform float t; uniform vec2 mouse; uniform float scroll; uniform float flow; uniform float vel; uniform float stir;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0., a = .5; mat2 r = mat2(.8,.6,-.6,.8);
  for(int i = 0; i < 5; i++){ v += a*n(p); p = r*p*2.02 + 3.1; a *= .5; } return v; }
void main(){
  vec2 uv = gl_FragCoord.xy / res;
  vec2 p = (gl_FragCoord.xy - .5*res) / res.y;
  p.y -= scroll;
  vec2 m = (mouse - .5*res) / res.y; m.y -= scroll;
  float d = length(p - m);
  p += (p - m) * .18 * exp(-d*d*6.);               // the cursor parts the smoke
  float sw = stir * exp(-d*d*5.);                   // ...and swirls it when it moves fast
  vec2 o = p - m; float cs = cos(sw), sn = sin(sw);
  p = m + vec2(cs*o.x - sn*o.y, sn*o.x + cs*o.y);
  p.y /= 1. + .35*vel;                              // smoke stretches with scroll speed
  float tt = t * .05 + flow;
  vec2 q = vec2(fbm(p*1.4 + vec2(tt, -tt*.6)), fbm(p*1.4 + vec2(-tt*.8, tt) + 5.2));
  vec2 r = vec2(fbm(p*1.8 + 3.*q + vec2(1.7, 9.2) + tt*.9), fbm(p*1.8 + 3.*q + vec2(8.3, 2.8) - tt*.7));
  float f = fbm(p*1.6 + 3.2*r);
  float smoke = smoothstep(.28, 1.0, f*f*2.1 + .3*length(q));
  smoke *= .55 + .45*smoothstep(1.05, .1, abs(uv.y - .45));  // denser through the middle band
  smoke *= .75 + .25*uv.y;                                    // cloud ceiling a bit brighter
  vec3 ash = mix(vec3(.16,.155,.15), vec3(.62,.6,.58), smoke);
  // ember light glowing inside the smoke: two slow-moving light pockets + one that follows the cursor
  vec2 l1 = vec2(-.75 + .25*sin(t*.07), -.35 + .15*cos(t*.05));
  vec2 l2 = vec2(.8 + .2*cos(t*.06), .3 + .2*sin(t*.08));
  float glow = (1. + vel*.9) * .7*exp(-dot(p-l1, p-l1)*2.2) + .7*exp(-dot(p-l2, p-l2)*2.8) + .55*exp(-d*d*5.);
  float lit = glow * (.35 + smoke) * (.6 + .4*fbm(p*3. - tt*2.));   // light catches the denser smoke
  vec3 ember = mix(vec3(.85, .3, .08), vec3(.95, .6, .36), smoke);
  vec3 col = mix(ash, ember, clamp(lit, 0., .7));
  gl_FragColor = vec4(col, clamp(smoke * .66 + lit * .25, 0., .85));
}`

export default function Smoke({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const gl = canvas.getContext('webgl', { premultipliedAlpha: false, antialias: false, alpha: true })
    if (!gl) { canvas.style.display = 'none'; return }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src); gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.style.display = 'none'; return }
    gl.useProgram(prog)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
    const u = (k: string) => gl.getUniformLocation(prog, k)
    const uRes = u('res'), uT = u('t'), uMouse = u('mouse'), uScroll = u('scroll'), uFlow = u('flow'), uVel = u('vel'), uStir = u('stir')

    // render small and let CSS upscale: smoke is soft anyway
    const SCALE = window.innerWidth < 700 ? 0.35 : 0.45
    let w = 0, h = 0
    const size = () => {
      w = Math.max(1, Math.round(window.innerWidth * SCALE))
      h = Math.max(1, Math.round(window.innerHeight * SCALE))
      canvas.width = w; canvas.height = h
      gl.viewport(0, 0, w, h)
    }
    size()

    let mx = w / 2, my = h / 2, tx = mx, ty = my
    const onMove = (e: PointerEvent) => { tx = e.clientX * SCALE; ty = (window.innerHeight - e.clientY) * SCALE }

    let raf = 0, flow = 0, stir = 0
    const start = performance.now()
    const frame = (now: number) => {
      const pmx = mx, pmy = my
      mx += (tx - mx) * 0.05; my += (ty - my) * 0.05
      const mv = Math.hypot(mx - pmx, my - pmy) / Math.max(1, h)       // cursor speed (screen heights/frame)
      stir += (Math.min(1.6, mv * 60) - stir) * 0.06
      flow += motion.v * 0.0009                                          // scrolling churns the smoke along
      gl.uniform2f(uRes, w, h)
      gl.uniform1f(uT, reduced ? 20 : (now - start) / 1000)
      gl.uniform2f(uMouse, mx, my)
      gl.uniform1f(uScroll, window.scrollY / window.innerHeight * 0.18)
      gl.uniform1f(uFlow, flow)
      gl.uniform1f(uVel, motion.speed)
      gl.uniform1f(uStir, reduced ? 0 : stir)
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (!reduced) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden && !reduced) raf = requestAnimationFrame(frame) }
    const onResize = () => { size(); if (reduced) frame(performance.now()) }
    const onScroll = () => { if (reduced) frame(performance.now()) }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('resize', onResize)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVis)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [])

  return <canvas ref={ref} aria-hidden className={`h-full w-full ${className}`} />
}
