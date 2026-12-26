export const PROJECTS = [
  {
    title: 'Aviary',
    meta: 'Next.js · Expo · AI · Current project',
    blurb:
      'Open-source envelope budgeting app for rupees. Log a spend in three taps and ask an AI about your budget. Live on web and Google Play.',
    tags: ['Next.js', 'React Native', 'MongoDB', 'Gemini'],
    code: 'https://github.com/Sukrittt/aviary',
    link: 'https://useaviary.com',
    extraLinks: [
      { label: 'Google Play ↗', href: 'https://play.google.com/store/apps/details?id=com.sukrit04.envelope' },
    ],
    media: { type: 'video', src: '/projects/aviary.mp4' },
  },
  {
    title: 'Claspr',
    meta: 'Next.js · TypeScript · tRPC · Full-stack',
    blurb: 'Classroom platform for assignments, notes, and discussions. Built solo.',
    tags: ['Next.js', 'TypeScript', 'tRPC', 'PostgreSQL'],
    code: 'https://github.com/Sukrittt/claspr',
    link: 'https://claspr-three.vercel.app',
    media: { type: 'video', src: '/projects/claspr.mp4' },
  },
  {
    title: 'Limetta',
    meta: 'Next.js · Personal finance · 57 GitHub stars',
    blurb: 'Expense tracker with multiple accounts, transfers, and dues. Built to replace three finance apps.',
    tags: ['Next.js', 'TypeScript', 'Tailwind'],
    code: 'https://github.com/Sukrittt/Limetta',
    link: 'https://limetta-theta.vercel.app',
    media: { type: 'image', src: '/projects/limetta.webp' },
  },
  {
    title: 'Spitha Diamonds',
    meta: 'Freelance · E-commerce · Jewelry',
    blurb: 'Brand and storefront for a diamond jewelry retailer. Freelance work, from product pages to checkout.',
    tags: ['Freelance', 'E-commerce', 'Client work'],
    code: null,
    link: 'https://spitha-diamonds-copy.vercel.app',
    media: { type: 'video', src: '/projects/spitha_diamonds.mp4' },
  },
  {
    title: 'Otaku-Sphere',
    meta: 'Next.js 13 · Community platform',
    blurb: 'Open-source hub for anime fans, with watchlists, leaderboards, and polls.',
    tags: ['Next.js', 'TypeScript', 'Community'],
    code: 'https://github.com/Sukrittt/Otaku-Sphere',
    link: 'https://otaku-sphere-nine.vercel.app',
    media: { type: 'image', src: '/projects/otaku_sphere.webp' },
  },
  {
    title: 'Polymer Bazaar',
    meta: 'Dashboard · B2B · Client work',
    blurb: 'Price-index dashboard that shows polymer market data to procurement teams.',
    tags: ['Dashboard', 'Data viz', 'Client work'],
    code: null,
    link: 'https://polymerbazaar.com',
    media: { type: 'image', src: '/projects/polymer-bazaar.png', fit: 'icon' },
  },
];

export const EXPERIENCE = [
  { when: 'Jun 2025 – Present', what: 'Frontend Developer, Sumeru Inc' },
  { when: 'Nov 2023 – May 2025', what: 'Full Stack Engineer Intern, Metaverse Ventures (M0)' },
  { when: '2022 – 2025', what: 'Bachelor of Computer Applications, Christ University, Bengaluru' },
];

// Mirrors the Skills section of the resume. Also feeds `knowsAbout` in the JSON-LD.
export const TOOLKIT = {
  Frontend: [
    'React.js', 'Next.js', 'TypeScript', 'JavaScript', 'React Native', 'Expo', 'HTML5', 'CSS3',
    'Tailwind CSS', 'shadcn/ui', 'Material UI', 'Framer Motion', 'GSAP', 'Redux', 'Jotai', 'TanStack Query',
  ],
  'Backend & APIs': [
    'Node.js', 'NestJS', 'REST APIs', 'tRPC', 'Prisma', 'MongoDB', 'MySQL', 'Redis', 'RabbitMQ',
    'WorkOS', 'OAuth 2.0', 'Webhooks',
  ],
  'Cloud & DevOps': [
    'AWS', 'Vercel', 'Docker', 'GitHub Actions', 'CI/CD', 'EAS Build', 'Microservices', 'Git', 'Postman', 'Swagger',
  ],
  'Testing & Quality': [
    'Vitest', 'Jest', 'React Testing Library', 'ESLint', 'Web Performance', 'Core Web Vitals',
    'Accessibility (WCAG)', 'Responsive Design',
  ],
  'AI & Payments': [
    'Vercel AI SDK', 'Google Gemini', 'Claude Code', 'Codex', 'Razorpay', 'PayPal', 'RevenueCat', 'Google Play Billing',
  ],
};
