export const profile = {
  name: 'Summaya Asif',
  role: 'Aspiring MERN Stack Developer',
  location: 'Karachi, Pakistan',
  phone: '+92 303 2230337',
  email: 'summaya622@gmail.com',
  linkedin: 'https://www.linkedin.com/in/summaya-asif-a0a220374/',
  github: 'https://github.com/Summaya123',
  cvUrl: '/Summaya-Asif-CV.pdf',
  typingRoles: [
    'MERN Stack Developer',
    'React.js Enthusiast',
    'UI Builder',
    'Problem Solver',
  ],
}

export const about = {
  bio: [
    "I'm a BS Information Technology student (5th semester) with hands-on full stack development experience gained during a 6-week internship at JS Bank.",
    'During my internship, I worked on an interactive back-office dashboard using the MERN stack — MongoDB, Express.js, React.js, and Node.js — along with MUI and Tailwind CSS for building clean, responsive interfaces. This gave me practical exposure to real-world software development: building components, managing state, and connecting front-end interfaces with back-end systems.',
    'I enjoy solving problems through code and am continuously building my skills as a MERN Stack Developer. I am currently looking for full stack development internships or entry-level roles where I can keep learning, contribute to real projects, and grow alongside a strong engineering team.',
  ],
  highlights: [
    { label: 'CGPA', value: '3.79' },
    { label: 'Semester', value: '5th' },
    { label: '@JS BANK', value: 'Ex Intern' },
    { label: 'Developer', value: 'Aspiring MERN Stack ' },
  ],
  coreSkills:
    'React.js | Node.js | Express.js | MongoDB | JavaScript | Tailwind CSS | MUI | REST APIs | Git',
}

export const experiences = [
  {
    role: 'Software Engineer Intern',
    company: 'JS Bank — Clifton (Forum Mall), 7th Floor',
    period: '2025 · 6-Week Internship',
    points: [
      'Built an interactive back-office dashboard using MUI, Tailwind CSS, React.js and Node.js.',
      'Gained practical exposure to component-based architecture, application state management, and connecting front-end interfaces with back-end systems.',
      'Collaborated in a professional engineering environment and delivered a real-world product feature.',
    ],
  },
]

export const education = [
  {
    degree: 'BS Information Technology',
    school: 'Bahria University, Karachi',
    period: '2024 — 2028 (Expected)',
    detail: 'Currently in 5th semester · CGPA 3.79',
  },
]

export const skillGroups = [
  {
    title: 'Frontend',
    icon: 'Web',
    items: ['React.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'Material UI (MUI)', 'HTML5 / CSS3'],
  },
  {
    title: 'Backend',
    icon: 'Storage',
    items: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
  },
  {
    title: 'Tools & Workflow',
    icon: 'Build',
    items: ['Git', 'GitHub', 'VS Code', 'Figma (basic)'],
  },
]

export const projects = [
  {
    title: 'SMART-CHEF',
    tech: ['React', 'Node.js', 'MongoDB', 'Express', 'Chatbot'],
    description:
      'A MERN-stack web app that helps beginners improve their cooking by fixing mistakes through a built-in chatbot. It offers beginner-friendly recipes adjustable by number of people and lets users add required ingredients straight to a shopping list.',
    link: '#',
    featured: true,
  },
  {
    title: 'Interactive Dashboard (JS Bank)',
    tech: ['React.js', 'Node.js', 'MUI', 'Tailwind', 'MongoDB', 'Recharts'],
    description:
      'A JS Bank back-office dashboard that automates credit card applications. Built with MUI and Recharts, it features real-time graphs tracking how many applications are pending, shared, or submitted.',
    link: '#',
    featured: true,
  },
  {
    title: 'The Kingdom Conquest Game',
    tech: ['C++', 'Data Structures', 'Algorithms'],
    description:
      'A console-based strategy game demonstrating practical DSA. A tree represents the kingdom map (castles as nodes), a circular queue manages army deployment (FIFO), and a doubly linked list records attack history. Players balance resources — gold, food, wood — to conquer castles.',
    link: '#',
    featured: false,
  },
]

export const certifications = [
  {
    title: 'Introduction to Generative AI using Gemini and LangChain',
    issuer: 'BUAIC',
    year: '2025',
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7462072818067730432/',
    note: 'I attended a workshop on “Introduction to Generative AI using Gemini and LangChain".It was a great learning experience where I explored the basics of Generative AI, prompt engineering, and AI application development using modern tools and frameworks.'
  },
]

export const techStack = [
  { name: 'React', color: '#61dafb' },
  { name: 'Node.js', color: '#3c873a' },
  { name: 'MongoDB', color: '#4db33d' },
  { name: 'Git', color: '#f1502f' },
  { name: 'MUI', color: '#0081cb' },
  { name: 'Tailwind', color: '#38bdf8' },
]

export const navItems = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Education', id: 'education' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Contact', id: 'contact' },
]
