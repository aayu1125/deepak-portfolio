// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: 'Deepak Kumar Kalwar',
  initials: 'DK',
  roles: ['Django Developer', 'Front-End Developer', 'Python Developer'],
  headline: 'Full-Stack Developer',
  intro:
    'BSc IT student at Asia Pacific University (APU). I build clean, responsive web applications with Django and JavaScript, with a working knowledge of SEO.',
  email: 'roy353858@gmail.com',
  phone: '9817191094',
  location: 'Pokhara, Nepal',
  github: 'https://github.com/aayu1125',
  githubLabel: 'github.com/aayu1125',
  instagram: 'https://www.instagram.com/kitsune_hades/',
  instagramLabel: '@kitsune_hades',
  cv: '', // e.g. '/Deepak-Kumar-Kalwar-CV.pdf' after adding the file to /public
}

export const stats = [
  { value: '3.54', label: 'CGPA' },
  { value: '7+', label: 'Projects' },
  { value: '2027', label: 'Graduating' },
]

export const about = {
  paragraphs: [
    'I am a second-year BSc IT student at Asia Pacific University (APU), focused on web development. My work centres on Django for the back end and HTML, CSS and JavaScript for responsive, user-friendly interfaces.',
    'I completed a 2-month Python Django Full Stack Development course at Swift Academy, and I have working knowledge of SEO, which helps me build pages that are well structured and easy to find.',
    'I am looking for an internship where I can contribute to real web projects, learn from experienced developers and keep growing as a full-stack developer.',
  ],
  traits: [
    { title: 'Web-Focused', text: 'Django, JavaScript and responsive front-end work are the core of what I build.' },
    { title: 'SEO-Aware', text: 'Knowledge of SEO helps me build pages that are clear, well structured and easy to find.' },
    { title: 'Always Learning', text: 'I pick up new tools quickly and apply them to real projects, not just coursework.' },
  ],
}

export const skills = [
  { icon: 'front', title: 'Front-End Development', text: 'Responsive, accessible interfaces built from scratch.', tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'] },
  { icon: 'back', title: 'Back-End Development', text: 'Server-side web applications with models, views and templates.', tags: ['Python', 'Django', 'REST concepts'] },
  { icon: 'code', title: 'Programming', text: 'Programming fundamentals and problem solving.', tags: ['Python', 'JavaScript', 'Java (foundational)'] },
  { icon: 'db', title: 'Database & Tools', text: 'Data modelling coursework and everyday developer tooling.', tags: ['Database Management', 'Git', 'GitHub', 'VS Code'] },
  { icon: 'design', title: 'UI / UX & Design', text: 'Clean layouts, consistent styling and attention to usability.', tags: ['UI/UX Basics', 'Canva', 'Responsive Layouts'] },
  { icon: 'seo', title: 'SEO Knowledge', text: 'Working knowledge of search-friendly content and page structure.', tags: ['SEO Basics', 'Keyword Research', 'Content Writing', 'MS Office'] },
]

export const projects = [
  {
    title: 'Sallyport',
    hue: 172,
    type: 'Security Tool · TypeScript + Node.js',
    status: 'Completed',
    description:
      'A security gate that sits between an AI agent and its MCP tools. It blocks data leaks that happen across several tool calls, hides tools that secretly change, asks a person before risky actions, and keeps a tamper-evident log.',
    highlights: ['Blocks the private data + untrusted content + outbound call attack', 'Policy simulator replays past calls against a new policy', 'Hash-chained audit log, dashboard and 78 automated tests'],
    stack: ['TypeScript', 'Node.js', 'MCP', 'YAML', 'Vitest'],
    repo: 'https://github.com/aayu1125/sallyport',
    live: '',
    featured: true,
  },
  {
    title: 'Tapedeck',
    hue: 265,
    type: 'Developer Tool · TypeScript + Node.js',
    status: 'Completed',
    description:
      'A tool for people who build AI agents. It records agent runs, turns a failed run into a replayable test, and breaks the agent\'s tools on purpose to give a 0-100 reliability score for CI.',
    highlights: ['Chaos replay: timeouts, empty and malformed tool results', 'Offline replay tests with no API cost', 'React dashboard, CLI and 69 automated tests'],
    stack: ['TypeScript', 'Node.js', 'Fastify', 'SQLite', 'React'],
    repo: 'https://github.com/aayu1125/tapedeck',
    live: '',
    featured: true,
  },
  {
    title: 'AssignDesk',
    hue: 215,
    type: 'Full-Stack · React + Node.js',
    status: 'Completed',
    description:
      'An assignment management system for schools with separate student, teacher and administrator logins. Students attempt timed work and see marking criteria; teachers mark and choose whether AI help is allowed.',
    highlights: ['Timed attempts and auto-marked MCQs', 'Notifications, calendar and gradebook', 'Teacher-controlled AI study helper'],
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'JWT'],
    repo: 'https://github.com/aayu1125/assigndesk',
    live: '',
    featured: true,
  },
  {
    title: 'TrekNepal',
    hue: 145,
    type: 'Full-Stack · Django',
    status: 'Completed',
    description:
      'A trek guide web application where visitors can browse treks, read reviews and follow a travel blog. Built with Django and a responsive, modern interface.',
    highlights: ['Trek listings and detail pages', 'Reviews and blog content', 'Django models, views and templates'],
    stack: ['Python', 'Django', 'HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/aayu1125/treknepal',
    live: '',
    featured: true,
  },
  {
    title: 'Hotel Booking Website',
    hue: 28,
    type: 'Front-End · Group Project',
    status: 'Completed',
    description:
      'A hotel website with room listings and a booking form with client-side validation, built as a team project.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    repo: '',
    live: '',
  },
  {
    title: 'College Website',
    hue: 340,
    type: 'Front-End · Class Project',
    status: 'Completed',
    description:
      'A multi-page recreation of the college website with consistent navigation and a responsive layout.',
    stack: ['HTML5', 'CSS3'],
    repo: '',
    live: '',
  },
  {
    title: 'Photographer Portfolio',
    hue: 48,
    type: 'Front-End · Personal',
    status: 'Completed',
    description:
      'A responsive portfolio website that presents photography work in a clean, image-first layout.',
    stack: ['HTML5', 'CSS3'],
    repo: '',
    live: '',
  },
]

export const certificates = [
  {
    title: 'Python Django Full Stack Development',
    issuer: 'Swift Academy, Pokhara',
    detail: '2-month course · 3 Oct – 2 Dec 2026',
    meta: 'Certificate of Completion · Issued 4 Dec 2026',
    image: '/certificates/swift-academy-django.jpg',
    alt: 'Swift Academy certificate of completion for the Python Django Full Stack Development course, awarded to Deepak Kumar Kalwar',
  },
  {
    title: 'Red Hat System Administration I (RH124)',
    issuer: 'Red Hat',
    detail: 'Version 9.3 · 40 credit hours',
    meta: 'Certificate of Attendance · 14 Jan 2026',
    image: '/certificates/redhat-rh124.jpg',
    alt: 'Red Hat certificate of attendance for Red Hat System Administration I (RH124), awarded to Deepak Kumar Kalwar',
    verify: 'https://www.credly.com/badges/2b59f317-d272-4a27-af33-2688fcba9b76',
  },
]

export const awards = [
  { title: 'Student of the Year', meta: 'Prativa Secondary School · 2077, 2078, 2079 BS' },
  { title: 'Discipline Student of the Year', meta: 'Prativa Secondary School · 2076 BS' },
]

export const education = [
  {
    title: 'BSc in Information Technology',
    place: 'Asia Pacific University (APU)',
    city: '',
    period: '2024 – 2027',
    detail: 'CGPA 3.54 · 97% attendance',
    text: 'Second year. Coursework in web development, programming and database management.',
    current: true,
  },
  {
    title: '+2 Management with Computer Science',
    place: 'Prativa Secondary School',
    city: 'Pokhara, Nepal',
    period: 'Completed',
    detail: 'GPA 3.37',
    text: 'Studied management with computer science, which built my interest in both business and computing.',
  },
  {
    title: 'Secondary Education Examination (SEE)',
    place: 'Prativa Secondary School',
    city: 'Pokhara, Nepal',
    period: 'Completed',
    detail: 'GPA 3.25',
    text: 'Completed Class 10 at Prativa Secondary School.',
  },
]
