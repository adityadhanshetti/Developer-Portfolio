// Everything you read on the page lives here. Replace the placeholders with your own story.
// Items marked (placeholder) are sample content so the layout reads like the real thing.

export const person = {
  name: 'D Aditya',
  initials: 'AD',
  role: 'Backend, Fullstack, Ai Engineer',
  location: 'Solapur, Maharashtra, India',
  timezone: 'Asia/Kolkata',
  tzLabel: 'IST',
  email: 'connect.adityadhanshetti@gmail.com',
  status: 'Open to work',
  listening: 'Hard to mind songs',
  booking: 'https://cal.com/',
  links: [
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://linkedin.com/' },
    { label: 'Instagram', icon: 'instagram', href: 'https://instagram.com/' },
    { label: 'GitHub', icon: 'github', href: 'https://github.com/adityadhanshetti' },
    { label: 'X', icon: 'x', href: 'https://x.com/' },
  ],
}

export const chapters = [
  { id: 'top', n: '01', label: 'Hello' },
  { id: 'story', n: '02', label: 'Origin' },
  { id: 'work', n: '03', label: 'Work' },
  { id: 'craft', n: '04', label: 'Craft' },
  { id: 'notes', n: '05', label: 'Notes' },
  { id: 'faq', n: '06', label: 'Questions' },
  { id: 'contact', n: '07', label: 'Say hello' },
]

export const dock = [
  { id: 'top', label: 'Home' },
  { id: 'story', label: 'Story' },
  { id: 'work', label: 'Work' },
  { id: 'notes', label: 'Notes' },
  { id: 'contact', label: 'Contact' },
]
// Which dock item lights up for each chapter
export const dockFor = { top: 'top', story: 'story', work: 'work', craft: 'work', notes: 'notes', faq: 'notes', contact: 'contact', footer: 'contact' }

export const origin = {
  title: 'It started with fixing small things on websites I used every day',
  body: [
    'I began writing code to patch the little annoyances: a clumsy form, a menu that jumped, a page that took forever to load. Fixing them turned into building them, and building them turned into caring about how they feel to use.',
    'Today I work where design and engineering meet. I sketch and prototype in Figma, ship in React and TypeScript, and spend the time in between on the details people only notice when they are missing.',
  ],
  principles: [
    { t: 'Listen first', d: 'Most of the work is understanding the person on the other side of the screen.' },
    { t: 'Prototype early', d: 'A rough working version answers questions that a long document never will.' },
    { t: 'Ship small', d: 'Small releases keep quality high and let real use decide what comes next.' },
  ],
}

export const path = [
  { year: '2020', icon: 'terminal', title: 'Wrote my first line of real code', place: 'University', text: 'Started a computer science degree and built a site for the campus robotics club.' },
  { year: '2022', icon: 'briefcase', title: 'First freelance clients', place: 'Self-employed', text: 'Designed and shipped marketing sites for three local businesses, from logo to launch.' },
  { year: '2024', icon: 'users', title: 'First engineering team', place: 'Company Two', text: 'Joined as an intern and shipped a real-time notifications feature end to end.' },
  { year: '2025', icon: 'layers', title: 'Frontend engineer', place: 'Company One', text: 'Own the design-system components and dashboards that thousands of people use daily.' },
  { year: '2026', icon: 'branch', title: 'Building in the open', place: 'Now', text: 'Maintaining an open-source component library and writing about what I learn along the way.' },
]

export const projects = [
  { id: 'great-ui', title: 'Great UI', text: 'An open-source React component library with motion built in, accessible and themeable.', tags: ['React', 'TypeScript', 'Motion'], href: '#' },
  { id: 'ping', title: 'Ping', text: 'Real-time chat with presence, threads and file sharing for small teams.', tags: ['Next.js', 'WebSockets'], href: '#' },
  { id: 'dropx', title: 'DropX', text: 'Cloud storage with drag-and-drop uploads, progress and shareable links.', tags: ['Node.js', 'S3'], href: '#' },
]

export const stack = [
  { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Node.js', 'PostgreSQL', 'Prisma', 'REST'] },
  { group: 'Design', items: ['Figma', 'Framer', 'Rive', 'After Effects'] },
  { group: 'Workflow', items: ['Git', 'Linux', 'Docker', 'CI/CD'] },
]

export const activity = { total: '1,530', note: 'contributions in the last year (placeholder data)' }

export const posts = [
  { date: 'Dec 15, 2026', title: 'Networking fundamentals: the OSI and TCP/IP models', tag: 'Networking', href: '#' },
  { date: 'Oct 23, 2026', title: 'Linux 101: permissions, processes and production services', tag: 'Linux', href: '#' },
  { date: 'Sep 02, 2026', title: 'Scroll-driven animation without the jank', tag: 'Frontend', href: '#' },
]

export const log = {
  title: 'Log #075',
  date: 'Oct 23, 2026',
  items: [
    'Studied process lifecycles and the difference between SIGTERM and SIGKILL',
    'Set up systemd services and read logs with journalctl',
    'Deployed a small stack with Caddy, PM2 and GitHub Actions',
  ],
}

export const faq = [
  { q: 'Are you available for new work?', a: 'Yes. I take on a small number of projects each quarter. Send a short note with your goals and timeline and I will reply within a day.' },
  { q: 'How do you work with a team?', a: 'Async first, with short check-ins. I share progress early through Figma and preview links so feedback lands while it is still cheap to change.' },
  { q: 'Do you design and build?', a: 'Both. I move from sketches to Figma to production code, which keeps what ships close to what was designed.' },
  { q: 'Which tools do you use most?', a: 'React, TypeScript and Tailwind on the frontend, Node and PostgreSQL behind it, and Figma for everything visual.' },
  { q: 'Can we work across time zones?', a: 'Yes. I am based in India and comfortable overlapping with Europe and the US mornings.' },
]

export const footerCredits = ['Figma', 'React', 'Tailwind CSS', 'Vite']
