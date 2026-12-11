// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: 'Jethro Katigbak Mandalones',
  shortName: 'Jethro',
  initials: 'JM',
  roles: ['Full-Stack Developer', 'AI Integration Developer', 'Software Engineer'],
  tagline:
    'Information Systems graduate building AI-integrated software that solves real business problems, from predictive analytics to mobile apps.',
  location: 'San Pablo City, Laguna, Philippines',
  email: 'mandalonesjeth748@gmail.com',
  github: 'https://github.com/Jetsyyy',
  linkedin: 'https://www.linkedin.com/in/jethromandalones/',
  facebook: 'https://www.facebook.com/jethjeth.mandalones',
  // WhatsApp needs the international format: 0945 730 2942 → +63 945 730 2942
  whatsapp: 'https://wa.me/639457302942',
  phoneDisplay: '+63 945 730 2942',
  resume: 'https://drive.google.com/file/d/18i_QD-arFGC7lMZagb80krc0bJ9RE3Ya/view',
}

// Video demos hosted in Google Drive ("Portolio Websites" folder, shared as anyone-with-link).
// `driveId` is the file id from the Drive share link.
export type Demo = {
  driveId: string
  title: string
  kind: string
  platform: 'Web' | 'Mobile'
  stack: string
  role: string
  description: string
  highlights: string[]
  portrait?: boolean
}

export const demos: Demo[] = [
  {
    driveId: '1cycaufQV_DLGk7mAX20n3Yo7EbxQVnPJ',
    title: 'Genrev Systems',
    kind: 'Web-based management system',
    platform: 'Web',
    stack: 'Laravel',
    role: 'Developer',
    // TODO: confirm details for Genrev Systems
    description: 'A full web system with secure account login and role-based access, shown end to end in a recorded walkthrough.',
    highlights: ['Account login & registration', 'Role-based access', 'Responsive dashboard UI'],
  },
  {
    driveId: '1D-MwmxlJNNfi27Bv9yr7e_NNn0A979mC',
    // the first version of Sandali; the current app is in `projects`
    title: 'Sandali v1',
    kind: 'Pixel-art study timer (first version)',
    platform: 'Web',
    stack: 'JavaScript',
    role: 'Developer',
    description: 'The first version of Sandali: a cozy pixel-art study room where you set a task, pick a theme and run a focused study-session timer. It has since been rebuilt in Flutter (see Projects).',
    highlights: ['Focus session timer', 'Custom themes & colours', 'Hand-crafted pixel-art scene'],
  },
  {
    driveId: '1xKL33D-CDo3dH3Ioa4gb_cht2VFvotCh',
    title: 'Succor Haven',
    kind: 'AI tutoring mobile app',
    platform: 'Mobile',
    stack: 'Flutter',
    role: 'Developer',
    description: 'A mobile tutoring companion with separate student, teacher and admin sign-in, bilingual UI and AI-guided study help.',
    highlights: ['Student / Teacher / Admin roles', 'Email & phone OTP sign-in', 'English / 中文 interface'],
    portrait: true,
  },
]

// The sales pitch: what clients can hire you for.
export const pitch = {
  headline: 'Full-stack systems',
  headlineAccent: 'with a business analyst’s mind.',
  sub: 'I design, build and ship web apps, AI tools and analytics systems, and I make sure each one solves a real business problem.',
  buildWords: ['web apps', 'AI tools', 'dashboards', 'voice agents', 'mobile apps', 'inventory systems'],
  availability: 'Available for freelance and full-time work, for clients in the Philippines and abroad.',
}

export type Service = { key: string; title: string; tag: string; body: string; deliverables: string[] }

export const services: Service[] = [
  {
    key: 'build',
    title: 'Build',
    tag: 'Web & system development',
    body: 'Custom web applications and information systems, from database design to deployment.',
    deliverables: ['Laravel / PHP systems', 'React & Next.js front-ends', 'REST APIs & auth'],
  },
  {
    key: 'ai',
    title: 'Integrate AI',
    tag: 'AI features & voice agents',
    body: 'Practical AI inside your product: chat, speech, tutoring and automated phone agents.',
    deliverables: ['OpenAI & Azure AI', 'Retell AI voice agents', 'Prompt & flow design'],
  },
  {
    key: 'analyze',
    title: 'Analyze',
    tag: 'Dashboards & forecasting',
    body: 'Turn operational data into decisions with dashboards, reports and demand forecasting.',
    deliverables: ['Predictive analytics', 'Inventory forecasting', 'KPI dashboards'],
  },
  {
    key: 'mobile',
    title: 'Go mobile',
    tag: 'Cross-platform apps',
    body: 'Android and iOS apps from a single Flutter codebase, backed by a real API.',
    deliverables: ['Flutter + Riverpod', 'Firebase / PostgreSQL', 'Node.js backends'],
  },
  {
    key: 'design',
    title: 'Design & Edit',
    tag: 'Graphics, video & UI',
    body: 'Scroll-stopping pubmats, branded social posts and short video edits, plus UI prototypes that match.',
    deliverables: ['Canva pubmats & social series', 'CapCut video edits', 'Figma UI prototypes'],
  },
  {
    key: 'plan',
    title: 'Plan',
    tag: 'Systems analysis',
    body: 'Requirements gathering and process modelling, so the right system gets built.',
    deliverables: ['Requirements & scope', 'Process & data models', 'Client coordination'],
  },
]

// Certificates hosted in Google Drive ("Seminar's Attended/ Certificate" folder, anyone-with-link).
export type Certificate = {
  driveId: string
  title: string
  issuer: string
  kind: string
  date: string
  detail: string
  skills: string[]
}

export const certificates: Certificate[] = [
  {
    driveId: '12DUDFw41LXQe9Z1yXzf3flqbAQNtFPBM',
    title: 'Artificial Intelligence in Data Analytics',
    issuer: 'DICT · Cybersecurity Bureau',
    kind: 'Certificate of Attendance · Webinar',
    date: 'Jan 26, 2025',
    detail: 'National webinar by the Department of Information and Communications Technology on applying AI to data analytics.',
    skills: ['AI', 'Data Analytics'],
  },
  {
    driveId: '174w3CBr8O8VBQ3h8YAMdGe2JISmfB1IL',
    title: 'Ethical Hacking and Data Security',
    issuer: 'PLSP · College of Computer Studies and Technology',
    kind: 'Certificate of Participation · Seminar',
    date: 'Apr 4, 2025',
    detail: 'Information Systems Club seminar on cybersecurity principles, ethical hacking practices and digital safety.',
    skills: ['Cybersecurity', 'Ethical Hacking'],
  },
  {
    driveId: '1RJuOFrHVWZ7GZ_xskx4QHsHOssOVnDYJ',
    title: 'Walang Iwanan sa Digital Bayanihan',
    issuer: 'PLSP · National ICT Month Celebration',
    kind: 'Certificate of Participation · Event',
    date: 'Jun 13–14, 2025',
    detail: 'Two-day National ICT Month celebration at PLSP CCST on digital inclusion and community tech.',
    skills: ['ICT', 'Digital Inclusion'],
  },
  {
    driveId: '1rnD2oEKrd8ZbkV6vTcy80RB4yPKTjMcR',
    title: 'Managing a Business Venture',
    issuer: 'Cisco Networking Academy',
    kind: 'Certificate of Course Completion',
    date: 'Dec 6, 2025',
    detail: 'Verified course credential covering venture financing, operations, business structures and risk management.',
    skills: ['Entrepreneurship', 'Business'],
  },
]

export const about = {
  paragraphs: [
    "I'm an Information Systems graduate majoring in Business Analytics at Pamantasan ng Lungsod ng San Pablo. I work at the point where software engineering meets business needs: I understand how a system is built and why an organization needs it.",
    'My work spans full-stack web development, AI integration, mobile apps, and data-driven decision support. I enjoy turning messy real-world processes into clean, reliable systems, and leading the teams that build them.',
  ],
  focus: ['Software Development', 'Business Analytics', 'AI Integration', 'System Development'],
  stats: [
    { value: '3', label: 'Industry roles' },
    { value: '300+', label: 'Students led' },
    { value: '4', label: 'Certificates' },
  ],
}

export const education = {
  school: 'Pamantasan ng Lungsod ng San Pablo (PLSP)',
  degree: 'BS Information Systems',
  major: 'Major in Business Analytics',
  years: '2022 – 2026',
  // Jethro confirmed: capstone was for Genrev Meat Production (2026-12-05); it's the first entry in `projects`
  capstone: { role: 'Lead Programmer', project: 'Genrev Meat Production' },
  honors: ["Top 6 Dean's Lister", 'Leadership Award', 'Service Award', 'Loyalty Award – Gawad Hiraya'],
}

export const qualifications = [
  {
    title: 'Full-Stack Development',
    body: 'End-to-end web systems with Laravel, Node.js and React, from database schema to deployed UI.',
  },
  {
    title: 'AI Integration',
    body: 'Shipping production features on OpenAI and Azure AI, including speech, tutoring and conversational tools.',
  },
  {
    title: 'Business Analytics',
    body: 'Predictive analytics and inventory forecasting that turn operational data into decisions.',
  },
  {
    title: 'Systems Analysis',
    body: 'Requirements gathering, process modelling and system design as a lead programmer and system analyst.',
  },
  {
    title: 'Continuous Learning',
    body: 'Certified in AI for Data Analytics (DICT), ethical hacking and data security, and Cisco’s Managing a Business Venture.',
  },
  {
    title: 'Leadership',
    body: 'Vice President of the PLSP IS Club, coordinating faculty and 300+ IS students.',
  },
]

export const techStack = [
  { group: 'Languages', items: ['PHP', 'JavaScript', 'HTML5', 'CSS3', 'SQL', 'Dart'] },
  { group: 'Frameworks & Libraries', items: ['Laravel', 'React.js', 'Next.js', 'Node.js', 'Tailwind CSS', 'Flutter', 'Riverpod', 'Blade'] },
  { group: 'Databases & Backend', items: ['MySQL', 'PostgreSQL', 'Firebase', 'Supabase'] },
  { group: 'AI & Emerging Tech', items: ['OpenAI API', 'Azure AI', 'Retell AI (Voice AI)', 'AI Integration', 'AI-powered apps', 'Predictive Analytics'] },
  { group: 'Dev Tools & Platforms', items: ['VS Code', 'Git', 'GitHub', 'Vercel', 'Render', 'Postman'] },
  { group: 'Design & Productivity', items: ['Figma', 'Canva', 'CapCut Pro', 'Notion', 'Trello', 'Google Workspace'] },
]

// Strongest professional areas, each backed by the tech used for it.
export const specializations = [
  { area: 'Full-Stack Web Development', via: 'Laravel · PHP · React · Node.js' },
  { area: 'Frontend Development', via: 'React · Tailwind CSS · JavaScript' },
  { area: 'Backend Development', via: 'PHP · Laravel · Node.js' },
  { area: 'Database Management', via: 'MySQL · PostgreSQL · Firebase' },
  { area: 'AI Integration', via: 'OpenAI · Azure AI · Retell AI' },
  { area: 'Voice AI Agents', via: 'Retell AI · prompts · call flows · testing' },
  { area: 'Business Analytics', via: 'Predictive analytics · Forecasting' },
  { area: 'UI/UX Design', via: 'Figma · Canva · Prototyping' },
  { area: 'Systems Analysis', via: 'Requirements gathering · System design' },
]

export type Project = {
  title: string
  kind: string
  role: string
  description: string
  tech: string[]
  badge?: string
  featured?: boolean
  link?: string
  // real screenshots in public/projects/<slug>/; shown in the browser frame instead of the mock
  shots?: { src: string; alt: string }[]
  /** the app's own icon, shown beside the title and in its tab */
  logo?: string
  mock: 'analytics' | 'chat' | 'mobile' | 'web' | 'ojt' | 'gallery'
}

export const projects: Project[] = [
  {
    title: 'Genrev Meat Production',
    kind: 'Predictive Analytics & Inventory Forecasting System',
    role: 'Lead Programmer / System Analyst · Capstone',
    badge: 'Capstone project',
    description:
      'A web-based system that forecasts inventory demand and surfaces predictive insights so the business can plan production and cut waste.',
    tech: ['Laravel', 'PHP', 'MySQL', 'Analytics'],
    mock: 'analytics',
    featured: true,
  },
  {
    title: 'Lasang Pinoy',
    logo: 'projects/lasang-pinoy/logo.svg',
    kind: 'Bilingual Filipino dessert recipe site · full-stack web app',
    role: 'Full-Stack Developer',
    description:
      'Step-by-step recipes for the desserts each Philippine province is proud of, in English and Filipino. Recipes switch between metric, US and Filipino tasa/kutsara measures and scale to any number of servings, with a full-screen cooking mode with step timers, a dessert map by province, search by the ingredients you already have, and an ingredient glossary. The home page opens on a 3D bilao and palayok built in three.js.',
    tech: ['React', 'TypeScript', 'three.js', 'Node.js', 'Express', 'PostgreSQL', 'Drizzle'],
    shots: [
      { src: 'projects/lasang-pinoy/home.webp', alt: 'Lasang Pinoy home: 3D bilao of dessert photos under fiesta banderitas' },
      { src: 'projects/lasang-pinoy/showcase.webp', alt: 'Dessert showcase featuring Buko Pandan' },
      { src: 'projects/lasang-pinoy/recipe-desktop.webp', alt: 'Sapin-sapin recipe page with prep, cook and rest times' },
      { src: 'projects/lasang-pinoy/map.webp', alt: 'Dessert map of the Philippines by province' },
    ],
    mock: 'web',
  },
  {
    title: 'TrackIt',
    logo: 'projects/trackit/logo.webp',
    kind: 'Centralized OJT Tracking & Documentation System',
    role: 'Full-Stack Developer · Freelance',
    description:
      'Built for a CCSE capstone team at DLSP: one Flutter app with Student, Instructor and Admin portals. Students upload weekly time records and accomplishment reports, instructors approve the hours, and admins manage sections, partner companies and requirements, with Excel and PDF reports.',
    tech: ['Flutter', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Vercel'],
    link: 'https://trackit-ojt-system.vercel.app',
    mock: 'ojt',
  },
  {
    title: 'Sandali',
    logo: 'projects/sandali/logo.webp',
    kind: '3D-styled time manager · Android app & installable website',
    role: 'Developer',
    description:
      'A time manager for students, built in Flutter: labeled study timers with Pomodoro and history, alarms that ring with your own music, and Planet Race, a fair random name picker for classrooms. One codebase ships as an Android APK and an offline-ready web app, and timers still ring after the app is closed or the page reloads.',
    tech: ['Flutter', 'Riverpod', 'Hive', 'PWA', 'Android'],
    shots: [{ src: 'projects/sandali/preview.webp', alt: 'Sandali: owl mascot holding a clock, with labeled timers, alarms with your music and Planet Race picker' }],
    mock: 'mobile',
  },
  {
    title: 'Wave 49A Memories',
    kind: 'Private photo & video wall · invite-only web app',
    role: 'Full-Stack Developer',
    description:
      'A private memory wall for my BPO training wave: albums for each event, drag-and-drop photo and video uploads that record who posted them and when, comments, emoji reactions, GIFs and @mentions. Sign-up works through admin-made invite codes per team, with limits, expiry and revoke, and only the uploader can edit or delete their memories.',
    tech: ['React', 'Vite', 'Framer Motion', 'Neon Postgres', 'Vercel Blob', 'Vercel'],
    // the app running locally with sample albums, names and placeholder photos (no real people)
    shots: [
      { src: 'projects/wave49a/home.webp', alt: 'Wave 49A home: cinematic album slider' },
      { src: 'projects/wave49a/albums.webp', alt: 'All albums page with numbered album cards' },
      { src: 'projects/wave49a/viewer.webp', alt: 'Memory viewer with reactions, reacted-by list and comments' },
      { src: 'projects/wave49a/grid.webp', alt: 'Album wall with filters by person and media type' },
    ],
    mock: 'gallery',
  },
  {
    title: 'Succor Haven',
    kind: 'AI Tutoring Mobile App',
    role: 'Developer',
    description: 'A mobile tutoring companion that gives learners personalised, AI-guided study help.',
    tech: ['Flutter', 'Riverpod', 'Node.js', 'PostgreSQL'],
    mock: 'mobile',
  },
  {
    title: 'eKalinga',
    kind: 'Mental Health Advocacy Website',
    role: 'Developer',
    description: 'A Laravel-based platform for PLSP that promotes mental health awareness and connects students to support.',
    tech: ['Laravel', 'Blade', 'MySQL'],
    mock: 'web',
  },
]

export type Job = {
  role: string
  org: string
  type: string
  location?: string
  period: string
  points: string[]
  tech?: string[]
}

// Kept as separate entries on purpose: short-term engagement, freelance and OJT.
export const experience: Job[] = [
  {
    role: 'Developer',
    org: "Gallagher's Resource LLC",
    type: 'Short-term engagement',
    period: 'Sep – Oct 2026',
    points: [
      'Worked on AI-powered voice agent development using Retell AI.',
      'Configured and tested voice agent prompts and call flows.',
      'Assisted with voice-agent behavior, background audio, and sound-related requirements.',
      'Collaborated on development tasks involving React, Next.js, Vercel, and Supabase.',
      'Participated in testing and troubleshooting AI voice-agent functionality.',
    ],
    tech: ['Retell AI', 'React', 'Next.js', 'Supabase', 'Vercel'],
  },
  {
    role: 'Freelance Web Designer & Laravel Developer',
    org: 'Freelance',
    type: 'Freelance',
    location: 'Remote / San Pablo City, Laguna',
    period: '2026',
    points: [
      'Designed and developed web-based applications using Laravel and PHP.',
      'Created responsive website interfaces and user-friendly layouts.',
      'Worked with database integration and backend functionality.',
      'Handled freelance development projects and client requirements.',
    ],
    tech: ['Laravel', 'PHP', 'MySQL'],
  },
  {
    role: 'Web Development / Research Development Intern',
    org: "Alexa's Engineering Services",
    type: 'Internship · 486 OJT hours',
    location: 'Calauan, Laguna',
    period: 'Feb – May 2026',
    points: [
      'Participated in research and web development initiatives.',
      'Led website development tasks alongside a fellow developer.',
      'Worked on UI prototyping and website interface improvements.',
      'Assisted with Gmail OTP integration and contact hub functionality.',
      'Created promotional materials and supported social media management.',
    ],
    tech: ['Web Development', 'UI Prototyping', 'Gmail OTP'],
  },
]

export const leadership = [
  { role: 'Vice President', org: 'PLSP Information Systems Club', period: 'SY 2025–2026', highlight: true },
  { role: 'Third Year Representative', org: 'IS Club' },
  { role: 'First & Second Year Representative', org: 'ALIW Organization' },
  { role: 'PubMat Member / Lead Graphic Designer', org: 'IS Club' },
  { role: 'Department Representative', org: 'CCST' },
]

export const leadershipSummary =
  'Coordinated between faculty and students and led initiatives reaching 300+ Information Systems students.'

// Graphics & video edits hosted in Google Drive ("My works | Canva Edits", anyone-with-link).
export type CreativeWork = {
  driveId: string
  title: string
  group: 'Campus' | 'Client' | 'Video'
  tool: string
  ratio: 'wide' | 'post' // 16:9 or 4:5
}

const campus = (driveId: string, title: string): CreativeWork => ({ driveId, title, group: 'Campus', tool: 'Canva', ratio: 'wide' })
const sudsies = (driveId: string, title: string): CreativeWork => ({ driveId, title, group: 'Client', tool: 'Canva', ratio: 'post' })

export const creativeWorks: CreativeWork[] = [
  { driveId: '12ixbMswqs06qwjvPzecRYaHm1vK0RMiJ', title: 'Verdecana', group: 'Video', tool: 'CapCut · Canva', ratio: 'wide' },
  campus('1ZxUDGWX_kndeEAte62gcFa_jt-eU1MQT', 'FORGE · Event pubmat'),
  sudsies('1HsNWp6B9_wGA9yqZj56k8Q11KXqzVCuF', 'Sudsies · Yachts & machines'),
  campus('1iT5BkjpOMI10z12GIGVdVK3FkzVO3l0G', 'ASCEND 2025'),
  sudsies('1CSPku_6KGNJe-61p5Gqv0Qhh0XgKZiv1', 'Sudsies · Couture-level cleaning'),
  campus('1kAMadtYP_z6_gdDD3ZHmy1IWegkGVvUv', 'Balik Eskwela'),
  { driveId: '1PE-XbPVesUmJgcSwcfhKoxBEz6q7QsS7', title: 'Product promo · Order now', group: 'Client', tool: 'Canva', ratio: 'wide' },
  sudsies('1lV2Dm1HCG4M87hRNrZSdFtjZEMYkpIug', 'Sudsies · Workmanship'),
  campus('13ZcG5RqkAEV4T3tqzmW9D20L0ckgLKj5', 'FORGE · Highlights'),
  sudsies('1oDt7AmD3cKBwAJ1YL48s0HG0C0-N_VaG', 'Sudsies · Preserving elegance'),
  campus('1lFG-wLqCJ-qYzJssJ7Aazkxf-C5G8rxB', 'Certificate design'),
  sudsies('1a7jKBUxb3QK_fU7x-u6p_GqWg2GPkmBd', 'Sudsies · Eco-friendly dry cleaners'),
  sudsies('1hCTYyQ7sDiauy1KTJvAFVEP64TI85b-I', 'Sudsies · Leisure & marine'),
  campus('1e9XTgu1dppraj77U8-9DVg2abFzgVzz_', 'ASCEND 2025 · Recap'),
  sudsies('18NW6QdNJVZ2baINNAcLg5w4ZAXdcHlkM', 'Sudsies · Wedding dress care'),
  sudsies('1QcYVo3Ozzqfhk38c8U5J670tJFAtW9jy', 'Sudsies · Luxury care, delivered'),
  campus('1Kuf4GfRkGU2-UrGIV7TNp3CFVYwhuhvf', 'Midterm Exam pubmat'),
  sudsies('1BudqMGaB8f9KJ2bMlgcglbRNJtxhUXUW', 'Sudsies · Exceptional garments'),
  sudsies('11obvisFpNmpidVsEk8UqMJfDbrAybBxi', 'Sudsies · Hand-finished luxury'),
  campus('1IoK3lvwm_h91mKeEfl5rCzp7YoDXDuCZ', 'Balik Eskwela · Kit'),
  sudsies('1tG_zLWUiB9q3fHPDYCOLy-PqBo31665_', 'Sudsies · Couture care'),
  sudsies('1Vnlx7zfqswTXuR7miaytEb9R1MX9iiQA', 'Sudsies · Expert care for every detail'),
  sudsies('1OxvdCjC__mIA_0c8pnt_KbhGkh_PiXeV', 'Sudsies · Dry cleaning experience'),
  sudsies('1qqi0tZLcHV0TkZIzcwFK1DHrI0Qukz5U', 'Sudsies · Steam finishing'),
]
