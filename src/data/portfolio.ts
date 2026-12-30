import type {
  CertificateItem,
  EducationItem,
  EngineeringPillar,
  ProfileData,
  ProjectItem,
  SkillGroup,
  SocialLink,
} from '../types/portfolio';

const withBase = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const profile: ProfileData = {
  name: 'Takdir Ghonmode',
  initials: 'TG',
  role: 'Java Backend Developer',
  headline: 'Building reliable backends & clean REST APIs in Java.',
  tagline:
    '3rd-year B.Tech student in Nagpur specializing in Spring Boot, Spring Security, MySQL, and REST API design.',
  location: 'Nagpur, Maharashtra, India',
  email: 'takdirghonmode8@gmail.com',
  resumeUrl: withBase('resume.pdf'),
  photoUrl: withBase('assets/profile.jpg'),
  githubUsername: 'TakdirGhonmode',
  leetcodeUsername: 'Takdirg22',
  careerInterests: [
    'Java Backend',
    'Spring Boot',
    'REST APIs',
    'Database Design',
    'System Design',
  ],
  about: {
    intro:
      'I build backend applications using Java, Spring Boot, and MySQL — focusing on clear data models, secure endpoints, and maintainable code.',
    educationSummary:
      'Completed Polytechnic in CS (84.23%), currently in 3rd year of B.Tech in Computer Technology (7.93 CGPA).',
    backendInterest:
      'Strongest interest in server-side architecture, authentication, and database-backed software.',
    problemSolvingApproach:
      'I practise DSA regularly on LeetCode in Java to sharpen logical problem solving.',
    careerGoal:
      'Open to backend engineering internships and entry-level Java developer roles.',
  },
};

export const socialLinks: SocialLink[] = [
  {
    platform: 'GitHub',
    label: 'GitHub',
    handle: 'TakdirGhonmode',
    url: 'https://github.com/TakdirGhonmode',
  },
  {
    platform: 'LinkedIn',
    label: 'LinkedIn',
    handle: 'takdir-ghonmode',
    url: 'https://www.linkedin.com/in/takdir-ghonmode-26a862318/',
  },
  {
    platform: 'LeetCode',
    label: 'LeetCode',
    handle: 'Takdirg22',
    url: 'https://leetcode.com/u/Takdirg22/',
  },
  {
    platform: 'Instagram',
    label: 'Instagram',
    handle: 'takdirghonmode3350',
    url: 'https://www.instagram.com/takdirghonmode3350/',
  },
];

// Polytechnic first, then Engineering (B.Tech)
export const educationTimeline: EducationItem[] = [
  {
    id: 'polytechnic',
    degree: 'Government Polytechnic, Gadchiroli',
    field: 'Diploma in Computer Engineering',
    status: 'Completed',
    scoreLabel: 'Aggregate',
    scoreValue: '84.23%',
    highlights: ['Core fundamentals in programming, OOP, and SQL.'],
  },
  {
    id: 'btech',
    degree: 'Yeshwantrao Chavan College of Engineering (YCCE), Nagpur',
    field: 'B.Tech in Computer Technology · Expected July 2028',
    status: '3rd Year · Pursuing',
    scoreLabel: 'CGPA',
    scoreValue: '7.93/10',
    highlights: ['Focused on Java, Spring Boot, databases, and DSA.'],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Programming',
    summary: 'Core languages',
    items: ['Java', 'Python', 'JavaScript'],
  },
  {
    category: 'Backend',
    summary: 'Server-side stack',
    items: ['Spring Boot', 'REST APIs', 'Spring Security', 'Hibernate', 'JPA'],
  },
  {
    category: 'Database',
    summary: 'Relational storage',
    items: ['MySQL', 'SQL'],
  },
  {
    category: 'Frontend',
    summary: 'Web UI integration',
    items: ['React (Familiar)', 'TypeScript (Familiar)', 'HTML', 'CSS'],
  },
  {
    category: 'Tools',
    summary: 'Dev workflow',
    items: ['Git', 'GitHub', 'Maven', 'Postman', 'IntelliJ IDEA'],
  },
  {
    category: 'Concepts',
    summary: 'Core principles',
    items: ['OOP', 'DSA', 'JWT', 'Auth & Authorization', 'Collections'],
  },
];

// Completed projects
export const completedProjects: ProjectItem[] = [
  {
    id: 'markethub',
    name: 'MarketHub',
    subtitle: 'Multi-vendor e-commerce platform',
    tier: 'primary',
    category: 'Full-Stack',
    status: 'Completed · Live',
    problemStatement:
      'Separating buyer/vendor access while keeping product and order data consistent.',
    description:
      'Spring Boot multi-vendor backend with Spring Security, MySQL, and a live React storefront.',
    features: [
      'REST APIs for catalog, auth, and orders',
      'Spring Security role-based access control',
      'MySQL persistence via JPA/Hibernate',
      'Live frontend deployed on Vercel',
    ],
    contribution: 'Backend APIs, MySQL schema, security setup, and React integration.',
    stack: ['Java', 'Spring Boot', 'Spring Security', 'MySQL', 'React'],
    architecture: ['React', 'REST API', 'Security', 'Service', 'MySQL'],
    screenshots: [
      {
        src: withBase('assets/markethub.jpg'),
        alt: 'MarketHub storefront preview',
        variant: 'landscape',
      },
    ],
    liveUrl: 'https://markethub-alpha-eight.vercel.app',
    endpoints: [
      { method: 'GET', path: '/api/products', description: 'Catalog list' },
      { method: 'POST', path: '/api/auth/login', description: 'User login' },
      { method: 'POST', path: '/api/orders', description: 'Place order' },
    ],
  },
  {
    id: 'daytrack',
    name: 'DayTrack',
    subtitle: 'Android productivity app',
    tier: 'featured',
    category: 'Android',
    status: 'Completed',
    problemStatement:
      'Reliable offline task tracking and scheduled reminders without internet dependency.',
    description:
      'Native Java & XML Android app with daily progress ring, repeat schedules, and AlarmManager alerts.',
    features: [
      'Daily Done, Pending & Missed tracking',
      'Categories, repeat days & reminders',
      'Offline storage using Room Database',
    ],
    contribution: 'XML UI, Java logic, Room DAOs, and AlarmManager notifications.',
    stack: ['Java', 'XML', 'Room Database', 'AlarmManager'],
    architecture: ['XML UI', 'Java', 'Room DAO', 'SQLite', 'AlarmManager'],
    screenshots: [
      {
        src: withBase('assets/daytrack-home.png'),
        alt: 'DayTrack home progress screen',
        variant: 'phone',
      },
      {
        src: withBase('assets/daytrack-task.png'),
        alt: 'DayTrack create task screen',
        variant: 'phone',
      },
    ],
    repoUrl: 'https://github.com/TakdirGhonmode/Day_Track',
  },
];

// Currently in progress — intermediate level
export const currentProjects: ProjectItem[] = [
  {
    id: 'trackdesk',
    name: 'TrackDesk',
    subtitle: 'Support helpdesk & ticket workflow',
    tier: 'additional',
    category: 'Full-Stack',
    status: 'In Progress',
    problemStatement:
      'Keeping support tickets organized across statuses, priorities, and comment threads.',
    description:
      'Intermediate full-stack ticketing app with Open, In Progress & Resolved boards.',
    features: [
      'Status workflow & priority queues',
      'Threaded comments in MySQL',
      'Spring Boot API with React board',
    ],
    contribution: 'REST API workflow, MySQL schema, and React dashboard.',
    stack: ['Java', 'Spring Boot', 'MySQL', 'React'],
    architecture: ['React', 'REST API', 'Service', 'MySQL'],
    screenshots: [
      {
        src: withBase('assets/trackdesk.jpg'),
        alt: 'TrackDesk board preview',
        variant: 'landscape',
      },
    ],
    endpoints: [
      { method: 'POST', path: '/api/tickets', description: 'Create ticket' },
      { method: 'PUT', path: '/api/tickets/{id}/status', description: 'Update status' },
    ],
  },
  {
    id: 'stockguard',
    name: 'StockGuard',
    subtitle: 'Inventory & order management API',
    tier: 'additional',
    category: 'Backend',
    status: 'In Progress',
    problemStatement:
      'Keeping stock counts accurate as incoming orders reserve and update products.',
    description:
      'Intermediate Spring Boot backend managing inventory items, orders, and relational stock updates.',
    features: [
      'Product & stock CRUD endpoints',
      'Order-to-inventory relational tracking',
      'Verified request contracts in Postman',
    ],
    contribution: 'Database schema, layered Spring Boot services, and API testing.',
    stack: ['Java', 'Spring Boot', 'MySQL', 'JPA', 'REST APIs'],
    architecture: ['Postman', 'REST API', 'Services', 'JPA', 'MySQL'],
    screenshots: [],
    endpoints: [
      { method: 'GET', path: '/api/inventory', description: 'List stock' },
      { method: 'POST', path: '/api/orders', description: 'Create order' },
      { method: 'PUT', path: '/api/inventory/{id}', description: 'Adjust quantity' },
    ],
  },
];

// Interesting upcoming / featured projects
export const featuredUpcoming: ProjectItem[] = [
  {
    id: 'vaultpay',
    name: 'VaultPay',
    subtitle: 'Digital wallet & double-entry ledger API',
    tier: 'featured',
    category: 'Backend',
    status: 'Planned',
    problemStatement:
      'Preventing double-spending and keeping balance history auditable under concurrent transfers.',
    description:
      'Upcoming fintech-style Spring Boot API featuring atomic wallet transfers, double-entry ledger, and idempotency keys.',
    features: [
      'ACID-safe peer-to-peer transfers',
      'Double-entry ledger audit trail',
      'JWT auth & idempotency protection',
    ],
    contribution: 'Domain modeling & system architecture design.',
    stack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'MySQL'],
    architecture: ['Client', 'JWT Guard', 'Transfer Service', 'Ledger', 'MySQL'],
    screenshots: [
      {
        src: withBase('assets/vaultpay.jpg'),
        alt: 'VaultPay interface preview',
        variant: 'landscape',
      },
    ],
    endpoints: [
      { method: 'POST', path: '/api/wallets/transfer', description: 'Atomic transfer' },
      { method: 'GET', path: '/api/ledger/history', description: 'Audit history' },
    ],
  },
  {
    id: 'quizarena',
    name: 'QuizArena',
    subtitle: 'Timed quiz & live leaderboard API',
    tier: 'featured',
    category: 'Backend',
    status: 'Planned',
    problemStatement:
      'Enforcing server-side timers, automated grading, and fast SQL ranking queries.',
    description:
      'Upcoming online assessment backend with timed sessions, auto-scoring, and leaderboards.',
    features: [
      'Author & participant role separation',
      'Server-side timer validation & scoring',
      'SQL-aggregated leaderboard rankings',
    ],
    contribution: 'API contract & schema planning.',
    stack: ['Java', 'Spring Boot', 'Spring Security', 'MySQL', 'JPA'],
    architecture: ['Client', 'Security', 'Quiz Engine', 'JPA', 'MySQL'],
    screenshots: [
      {
        src: withBase('assets/quizarena.jpg'),
        alt: 'QuizArena interface preview',
        variant: 'landscape',
      },
    ],
    endpoints: [
      { method: 'GET', path: '/api/quizzes', description: 'List quizzes' },
      { method: 'POST', path: '/api/attempts/submit', description: 'Auto grade' },
    ],
  },
];

export const engineeringApproach: EngineeringPillar[] = [
  {
    id: 'backend',
    icon: 'server',
    title: 'Layered Backend',
    description: 'Clean Controller → Service → Repository separation.',
    exampleProject: 'MarketHub',
    exampleDetail: 'Decoupled catalog and order logic.',
  },
  {
    id: 'api',
    icon: 'route',
    title: 'REST API Design',
    description: 'Predictable URLs, HTTP status codes & Postman testing.',
    exampleProject: 'StockGuard',
    exampleDetail: 'Structured inventory & order routes.',
  },
  {
    id: 'database',
    icon: 'database',
    title: 'Database Design',
    description: 'Normalized MySQL schemas & offline Room storage.',
    exampleProject: 'MarketHub & DayTrack',
    exampleDetail: 'Server SQL + offline Android SQLite.',
  },
  {
    id: 'auth',
    icon: 'shield',
    title: 'Security & Auth',
    description: 'Protected routes using Spring Security & JWT.',
    exampleProject: 'MarketHub',
    exampleDetail: 'Role-based vendor & buyer access.',
  },
  {
    id: 'problem-solving',
    icon: 'cpu',
    title: 'Problem Solving',
    description: 'Edge-case focus backed by Java DSA practice.',
    exampleProject: 'LeetCode & DayTrack',
    exampleDetail: 'Recurring schedule & reminder logic.',
  },
  {
    id: 'maintainability',
    icon: 'code',
    title: 'Clean Code',
    description: 'OOP, Collections, clear naming & Git history.',
    exampleProject: 'All Projects',
    exampleDetail: 'Small, readable, focused classes.',
  },
];

export const certificates: CertificateItem[] = [
  {
    id: 'hackerrank-software-engineer',
    title: 'Software Engineer',
    issuer: 'HackerRank',
    date: '30 Dec 2026',
    credentialId: 'F079BFE6F7E3',
    category: 'Role Certification',
    fileUrl: withBase('certificates/hackerrank-software-engineer.pdf'),
    type: 'pdf',
  },
  {
    id: 'hackerrank-java-basic',
    title: 'Java (Basic)',
    issuer: 'HackerRank',
    date: '29 Dec 2026',
    credentialId: '5C3BD619E94C',
    category: 'Skill Certification',
    fileUrl: withBase('certificates/hackerrank-java-basic.pdf'),
    type: 'pdf',
  },
];
