// Everything you read on the page lives here, filled in from the resume.
// Contact links for LinkedIn and Instagram, and the booking link, are placeholders until you add the real URLs.

export const person = {
    name: "Aditya Dhanshetti",
    initials: "AD",
    role: "Backend and AI engineer",
    location: "Solapur, Maharashtra, India",
    timezone: "Asia/Kolkata",
    tzLabel: "IST",
    email: "connect.adityadhanshetti@gmail.com",
    status: "Open to work",
    listening: "Hard to mind songs",
    booking: "https://cal.com/",
    githubUser: "adityadhanshetti",
    links: [
        {
            label: "LinkedIn",
            icon: "linkedin",
            href: "https://www.linkedin.com/in/aditya-dhanshetti/",
        },
        {
            label: "Instagram",
            icon: "instagram",
            href: "https://www.instagram.com/aditya_d____/",
        },
        {
            label: "GitHub",
            icon: "github",
            href: "https://github.com/adityadhanshetti",
        },
    ],
};

export const chapters = [
  { id: 'top', n: '01', label: 'Hello' },
  { id: 'story', n: '02', label: 'Origin' },
  { id: 'experience', n: '03', label: 'Experience' },
  { id: 'work', n: '04', label: 'Projects' },
  { id: 'craft', n: '05', label: 'Craft' },
  { id: 'faq', n: '06', label: 'Questions' },
  { id: 'contact', n: '07', label: 'Say hello' },
]

export const dock = [
  { id: 'top', label: 'Home' },
  { id: 'story', label: 'Story' },
  { id: 'experience', label: 'Career' },
  { id: 'work', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]
// Which dock item lights up for each chapter
export const dockFor = { top: 'top', story: 'story', experience: 'experience', work: 'work', craft: 'work', faq: 'contact', contact: 'contact', footer: 'contact' }

export const origin = {
  title: 'I design the system first, then build it one piece at a time',
  body: [
    'Curiosity about how technology works is what pulled me into engineering, and it still sets the pace. I am a computer science student at MIT Vishwaprayag University in Solapur, and I work as an engineer alongside the degree. Whatever the problem, I start the same way: write down the goal, map the parts, then build and check each one.',
    'It is how I approach security. At Sentinel Layer I lead a session security platform, from the monitoring API to the AWS architecture. It is also how I approach generative AI, where retrieval, agents and guardrails are planned as a single system before anything ships.',
  ],
  principles: [
    { t: 'Define the problem', d: 'Write down the goal and the constraints first, like a sub-150ms p99 target, before choosing any tools.' },
    { t: 'Design the system', d: 'Map the components, the data flow and the failure modes, with authentication and access control in the first draft.' },
    { t: 'Build in steps and verify', d: 'Ship in small pieces and check each one, from unit tests to an end-to-end smoke test.' },
  ],
}

export const path = [
  { year: '2023', icon: 'terminal', title: 'Started a B.Tech in Computer Science', place: 'MIT Vishwaprayag University, Solapur', text: 'The start of the degree I am still working on.' },
  { year: '2024', icon: 'briefcase', title: 'Web and AI developer intern', place: 'E-arth Solutions', text: 'Built an admission portal and contributed to tuberculosis detection using DICOM datasets and COVID-19 medical data analysis.' },
  { year: 'Apr 2026', icon: 'shield', title: 'Technical Lead', place: 'Sentinel Layer', text: 'Took the lead on a post-login session security platform, from the monitoring API to the AWS architecture.' },
  { year: 'Jul 2026', icon: 'users', title: 'Software development engineer intern', place: 'AppOrbits', text: 'Started architecting a B2B services marketplace alongside the lead role.' },
  { year: 'Now', icon: 'branch', title: 'Going deeper into agentic AI', place: 'Ongoing', text: 'Working with LangGraph, multi-agent systems, evaluation and guardrails, so AI features can be trusted in production.' },
]

export const experience = [
  {
    company: 'Sentinel Layer Pvt Ltd',
    role: 'Technical Lead',
    period: 'Apr 2026 – October 2026',
    meta: 'Post-login session security platform · Remote',
    stats: ['50+ signals analysis', 'Whole system','Handled a team of 4+ dev','Contributed to GTM'],
    points: [
      'Architected a real-time session monitoring API with a math-first anomaly detection engine, targeting sub-150ms p99 latency.',
      'Led the infrastructure redesign to a production AWS architecture.',
      'Built a browser security SDK that collects 50+ security signals with minimal integration.',
    ],
  },
  {
    company: 'AppOrbits',
    role: 'Software development engineer intern',
    period: 'Jul 2026 – Present',
    meta: 'B2B services marketplace · Remote',
    stats: ['SDLC','UI/UX','Backend flows','Testing','Features Implementation'],
    points: [
      'Architected a production-ready marketplace supporting 70+ services with Next.js 16, Fastify and MongoDB.',
      'Built role-based access control, automated email invitations, and a full-lifecycle lead and quotation system with TypeScript, Express, Prisma and PostgreSQL.',
    ],
  },
  {
    company: 'E-arth Solutions Pvt Ltd',
    role: 'Web and AI developer intern',
    period: 'Jul 2024 – Sep 2024',
    meta: 'Admission portal and medical imaging · Remote',
    stats: ['Teamwork','Frontend'],
    points: [
      'Developed an admission portal system.',
      'Contributed to tuberculosis detection using DICOM datasets, and analysed COVID-19 medical data.',
    ],
  },
]

export const projects = [
    {
        id: "nosave",
        title: "NOSave",
        text: "A private, local-first assistant that answers questions about your documents without sending them anywhere.",
        points: [
            "Hybrid retrieval that combines vector embeddings with BM25 on SQLite FTS5, with streamed answers and source citations.",
            "Model routing with automatic fallback between Colibri and Ollama, plus PII detection and prompt-injection protection.",
        ],
        tags: ["Python", "FastAPI", "React", "SQLite", "LLM engine",'Privacy (PII) detection'],
        href: "https://github.com/adityadhanshetti/NoSave",
    },
    {
        id: "campusconnect",
        title: "CampusConnect",
        text: "A collaboration platform that matches students by skill and gives teams private workspaces.",
        points: [
            "Simple and modern UI/UX, real-time chat over STOMP and WebSocket, and a feedback-driven reputation system.",
            "Checked with 18 backend tests, 12 frontend tests and a 92-check API smoke test.",
        ],
        tags: ["React", "Tailwind CSS", "Spring Boot", "MongoDB", "Clerk",'Realtime'],
        href: "https://github.com/adityadhanshetti/CampusConnect",
    },
    {
        id: "promptverse",
        title: "Prompt Verse",
        text: "A community for discovering, improving and managing prompts, with the LLM built in.",
        points: [
            "Dynamic variable editors, prompt versioning and LLM-assisted optimisation.",
            "Social features so good prompts get shared and reused.",
        ],
        tags: ["MERN", "Ollama", "Clerk", "TanStack Query"],
        href: "https://github.com/adityadhanshetti/Prompt-Verse",
    },
];

export const stack = [
  { group: 'Languages', items: ['Java', 'Python', 'C', 'C++', 'JavaScript', 'TypeScript'] },
  { group: 'Backend', items: ['Spring', 'Node.js', 'Express.js', 'Fastify', 'FastAPI', 'Flask'] },
  { group: 'Web', items: ['React', 'Next.js', 'Tailwind CSS'] },
  { group: 'GenAI and agents', items: ['Agentic AI', 'Multi-agent systems', 'LangGraph', 'LangChain', 'RAG', 'RAGAS', 'LLM evaluation', 'AI guardrails', 'Ollama', 'Hugging Face', 'Fine-tuning', 'Prompt engineering'] },
  { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQLite', 'Redis', 'Vector databases'] },
  { group: 'Cloud and tools', items: ['AWS', 'Docker', 'Git and GitHub', 'Railway', 'Vercel', 'Postman'] },
]

export const faq = [
  { q: 'How do you approach a new problem?', a: 'The same way each time. I define the goal and the constraints, design the system on paper, break it into steps, build and test one step at a time, then review what I learned. A clear process keeps the work predictable.' },
  { q: 'What are you working on right now?', a: 'I lead a post-login session security platform at Sentinel Layer, build a B2B services marketplace as a software engineer intern at AppOrbits, and finish my B.Tech in Computer Science.' },
  { q: 'What kind of problems do you like?', a: 'Backends that have to be fast, secure and reliable: real-time APIs, authentication, and systems with clear performance targets. I also enjoy the AI side, from retrieval to agents.' },
  { q: 'What AI work have you built?', a: 'NOSave is a local retrieval assistant with hybrid search, citations, model routing and safety checks. I also work with LangGraph, LangChain, evaluation with RAGAS and guardrails.' },
  { q: 'Which stack do you reach for?', a: 'TypeScript with Node, Fastify or Express, or Java with Spring, on PostgreSQL or MongoDB. Python and FastAPI for AI services, React and Next.js for the interface, and AWS with Docker to run it.' },
  { q: 'Can we work across time zones?', a: 'Yes. Every role I have had so far has been remote. I am based in India and keep to IST, with room to overlap with other time zones.' },
]

export const footerCredits = ['Creativity', 'Stress', 'late nights caffeien', 'Hopes', 'Idea']
