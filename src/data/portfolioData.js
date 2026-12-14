export const profile = {
  brand: 'rohankishore',
  name: 'Rohan Kishore',
  tagline: 'Building Python desktop apps, engineering tools, and sharp web UI.',
  role: 'ECE Student at CET · Developer',
  location: 'Trivandrum, Kerala',
  emailHandle: 'rohankishore7461',
  githubUrl: 'https://github.com/rohankishore',
  githubHandle: 'rohankishore',
  linkedinUrl: 'https://www.linkedin.com/in/rohankishore/',
  resumeUrl: '/resume.pdf',
  availability: 'Looking out for internships & cool projects',
  bio: [
    "I'm a 19-year-old developer and Electrical & Computer Engineering student at CET, building Python desktop applications, practical engineering tools, and sharp web experiences that people actually enjoy using.",
    'Currently building Koodaram and Aura Text — focused on turning rough ideas into fast, maintainable software with clean interfaces.',
  ],
}

export const techStack = [
  'Python / C++ / MySQL / HTML5 / CSS3',
  'PyQt6 / Tkinter / NumPy / Matplotlib',
  'JavaScript / React / Vite / UI Systems',
  'Git / GitHub / PyCharm / VS Code',
  'Figma / Canva / Windows / ChatGPT',
]

export const interestStack = [
  'Desktop Applications / Python Tooling',
  'Web Development / UI Systems',
  'Engineering Utilities / Student Tools',
  'Open Source / Community Tech',
]

export const projects = [
  {
    id: '001',
    year: '2026',
    meta: 'Featured Project',
    title: 'Aura Text',
    monogram: 'A',
    repoUrl: 'https://github.com/rohankishore/Aura-Text',
    description:
      'A modern IDE and text editor built with PyQt6 and QScintilla, designed for extensibility, polished workflows, and a serious desktop experience.',
    tags: ['Python', 'PyQt6', 'QScintilla'],
  },
  {
    id: '002',
    year: '2026',
    meta: 'Featured Project',
    title: 'Schemix',
    monogram: 'S',
    repoUrl: 'https://github.com/rohankishore/Schemix',
    description:
      'An all-in-one engineering workspace for students and builders, combining scientific utilities, note-taking, and circuit-analysis-friendly workflows.',
    tags: ['Python', 'PyQt6', 'NumPy', 'Matplotlib'],
  },
  {
    id: '003',
    year: '2026',
    meta: 'Currently Building',
    title: 'Koodaram',
    monogram: 'K',
    liveUrl: 'https://koodaram.vercel.app',
    repoUrl: 'https://koodaram.vercel.app',
    description:
      'A community platform focused on connection, discovery, and smooth user interaction, with a product-first approach to frontend clarity.',
    tags: ['Web App', 'Community Platform', 'Frontend'],
  },
  {
    id: '004',
    year: '2026',
    meta: 'Currently Building',
    title: 'NoMoreBS',
    monogram: 'N',
    repoUrl: 'https://github.com/rohankishore/NoMoreBS',
    description:
      'A blunt, irreverent to-do app built around fast capture, direct feedback, and a personality that refuses to feel generic.',
    tags: ['Product Design', 'Task App', 'Web'],
  },
  {
    id: '005',
    year: '2025',
    meta: 'Featured Project',
    title: 'Youtility',
    monogram: 'Y',
    repoUrl: 'https://github.com/rohankishore/Youtility',
    description:
      'A sleek YouTube downloader handling playlists, audio, subtitles, and batch workflows with a clean fluent-style desktop interface.',
    tags: ['Python', 'PyQt6', 'yt-dlp'],
  },
  {
    id: '006',
    year: '2025',
    meta: 'Featured Project',
    title: 'AnimeSnap',
    monogram: 'AS',
    repoUrl: 'https://github.com/rohankishore/AnimeSnap',
    description:
      'A screenshot-based anime lookup tool that identifies episode-level details using the trace.moe API inside a compact desktop workflow.',
    tags: ['Python', 'PyQt6', 'API'],
  },
]

export const experiences = [
  {
    period: 'Current Position',
    company: 'IET On Campus CET',
    role: 'Technical Coordinator',
    highlights: [
      'Coordinate technical initiatives and help turn student-led ideas into usable products, demos, and internal tooling.',
      'Support planning and execution for tech-focused activities, with an emphasis on implementation quality and practical delivery.',
      'Work across teams to keep engineering tasks organized, realistic, and actually shippable.',
    ],
  },
  {
    period: 'Current Position',
    company: 'Tinkerhub CET',
    role: 'Subpanel Member',
    highlights: [
      'Contribute to community-driven technical initiatives and collaborate on programs that help students build and ship faster.',
      'Participate in planning, execution, and technical support for hands-on events and learning tracks.',
      'Help strengthen the builder culture around open collaboration, experimentation, and peer learning.',
    ],
  },
  {
    period: 'Current Position',
    company: 'Glitch CET',
    role: 'Technical Member',
    highlights: [
      'Work on technical execution for club activities, prototypes, and internal digital experiences.',
      'Support project development with a focus on frontend polish, usability, and rapid iteration.',
      'Collaborate with other members on practical builds that balance creativity with maintainable engineering.',
    ],
  },
  {
    period: 'Current Position',
    company: 'FOSSCET',
    role: 'Member',
    highlights: [
      'Contribute to open-source-oriented student initiatives and community-led technical efforts.',
      'Participate in collaborative projects and discussions around practical software building and shared learning.',
      'Support a builder culture centered on openness, experimentation, and community contribution.',
    ],
  },
  {
    period: 'Current Position',
    company: 'GDGC CET',
    role: 'Tech Subpanel Member',
    highlights: [
      'Contribute to the technical side of community programs, workshops, and collaborative student projects.',
      'Help shape implementation details for event experiences and builder-facing initiatives.',
      'Bring a product-minded approach to student tech communities with consistent attention to execution quality.',
    ],
  },
]

export const recognition = [
  {
    title: 'Technical Coordinator',
    org: 'IET On Campus CET',
    note: 'Student-led technical programs, tooling, and delivery.',
  },
  {
    title: 'Open Source',
    org: 'GitHub · @rohankishore',
    note: 'Desktop tools, editors, and utilities shipped in public.',
    href: 'https://github.com/rohankishore',
  },
  {
    title: 'Freelance',
    org: 'Fiverr · rohancodespy',
    note: 'Product-minded Python and UI work for clients.',
    href: 'https://www.fiverr.com/rohancodespy/',
  },
  {
    title: 'HackerRank',
    org: 'rohankishore7461',
    note: 'Practice track for algorithms and problem solving.',
    href: 'https://www.hackerrank.com/profile/rohankishore7461',
  },
]

export const navItems = [
  { id: 'overview', label: 'Overview', to: '/' },
  { id: 'projects', label: 'Projects', to: '/#projects' },
  { id: 'writing', label: 'Writing', to: '/#writing' },
  { id: 'experience', label: 'Experience', to: '/#experience' },
  { id: 'stack', label: 'Stack', to: '/#stack' },
  { id: 'recognition', label: 'Recognition', to: '/#recognition' },
]

export const contactItems = [
  {
    label: 'GitHub',
    value: '@rohankishore',
    href: 'https://github.com/rohankishore',
    icon: '↗',
  },
  {
    label: 'LinkedIn',
    value: '/in/rohankishore',
    href: 'https://www.linkedin.com/in/rohankishore/',
    icon: '↗',
  },
  {
    label: 'HackerRank',
    value: 'rohankishore7461',
    href: 'https://www.hackerrank.com/profile/rohankishore7461',
    icon: '↗',
  },
  {
    label: 'Fiverr',
    value: 'rohancodespy',
    href: 'https://www.fiverr.com/rohancodespy/',
    icon: '↗',
  },
]
