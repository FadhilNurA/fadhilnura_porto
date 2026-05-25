import { Project, Experience, Skill } from './types';

export const SKILL_CATEGORIES = {
  language: 'Languages',
  frontend: 'Frontend Web',
  backend: 'Backend & Client-Side API',
  blockchain: 'Web3 & Smart Contracts',
  database: 'Databases & Hosting',
  devops: 'Infrastructure & Tooling',
};

export const SKILLS_DATA: Skill[] = [
  // Languages
  { name: 'JavaScript', category: 'language', iconName: 'FileJson', proficiencyLevel: 5 },
  { name: 'TypeScript', category: 'language', iconName: 'Codepen', proficiencyLevel: 5 },
  { name: 'Python', category: 'language', iconName: 'Terminal', proficiencyLevel: 4 },
  { name: 'Solidity', category: 'blockchain', iconName: 'Boxes', proficiencyLevel: 4 },
  
  // Frontend
  { name: 'Next.js', category: 'frontend', iconName: 'Globe', proficiencyLevel: 5 },
  { name: 'Vue.js', category: 'frontend', iconName: 'Layers', proficiencyLevel: 4 },
  { name: 'React', category: 'frontend', iconName: 'Cpu', proficiencyLevel: 5 },
  { name: 'Flutter', category: 'frontend', iconName: 'Smartphone', proficiencyLevel: 4 },
  
  // Backend
  { name: 'Spring Boot', category: 'backend', iconName: 'Coffee', proficiencyLevel: 4 },
  { name: 'Express / Node.js', category: 'backend', iconName: 'Server', proficiencyLevel: 5 },
  
  // Databases & Cloud
  { name: 'Supabase', category: 'database', iconName: 'Database', proficiencyLevel: 5 },
  { name: 'PostgreSQL', category: 'database', iconName: 'Table', proficiencyLevel: 4 },
  
  // DevOps / Core Infrastructure
  { name: 'Docker', category: 'devops', iconName: 'HardDrive', proficiencyLevel: 4 },
  { name: 'Git', category: 'devops', iconName: 'GitBranch', proficiencyLevel: 5 }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'jejakriya',
    title: 'JejaKriya Protocol',
    category: 'web3',
    brief: 'Decentralized DeFi RWA (Real World Asset) Fractionalized Protocol',
    description: 'A Web3-native protocol enabling international collectors to buy fractionalized ownership of authentic physical craftwork and cultural masterpieces created by local Indonesian artisans.',
    tags: ['Solidity', 'Next.js', 'Web3.js', 'IPFS'],
    featured: true,
    achievement: '🏆 Hackathon Finalist',
    visualType: 'browser',
    stats: [
      { label: 'Artisans Onboarded', value: '85' }
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/FadhilNurA'
  },
  {
    id: 'lito',
    title: 'Lito Aquaculture IoT',
    category: 'ai-iot',
    brief: 'Embedded IoT & ML Smart Aquaculture Management System',
    description: 'An end-to-end intelligent IoT ecosystem leveraging Edge-Computing & Machine Learning algorithms to analyze water temperature, pH values, dissolved oxygen pools, and automate feeding schedules.',
    tags: ['Python', 'Flutter', 'IoT', 'Spring Boot', 'TensorFlow'],
    featured: true,
    achievement: '🏆 Hackathon Finalist',
    visualType: 'dashboard',
    stats: [
      { label: 'Prediction Accuracy', value: '94.2%' },
      { label: 'Feed Overhead Saved', value: '28%' },
      { label: 'Uptime Reliability', value: '99.9%' }
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/FadhilNurA'
  },
  {
    id: 'gorgemilang',
    title: 'Gor Gemilang Condet',
    category: 'fullstack',
    brief: 'Automated Booking & Multi-Court Inventory Management Engine',
    description: 'A high-performance booking system created to optimize physical court allocation, streamline real-time calendar syncing, and process transaction invoice automation for GOR sport complexes.',
    tags: ['JavaScript', 'Next.js', 'Spring Boot', 'Supabase'],
    featured: true,
    visualType: 'browser',
    stats: [
      { label: 'Bookings Processed', value: '12,000+' },
      { label: 'Active Users', value: '3,500+' },
      { label: 'No Show Reduction', value: '45%' }
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/FadhilNurA'
  },
  {
    id: 'whybandung',
    title: 'Why Bandung UI Suite',
    category: 'mobile',
    brief: 'Comprehensive Tourism Exploration Web & Mobile Hub',
    description: 'A dual cross-platform client experience to guide municipal tours, highlight historic sites, and register regional business operators throughout Bandung city. Integrates offline maps and cached guides.',
    tags: ['Flutter', 'Django', 'HTML', 'Supabase'],
    featured: false,
    visualType: 'mobile',
    stats: [
      { label: 'App Store Ratings', value: '4.9â˜…' },
      { label: 'Monthly Visitors', value: '40,000+' }
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/FadhilNurA'
  },
  {
    id: 'circlemobile',
    title: 'Circle App',
    category: 'mobile',
    brief: 'Lightweight Close-Friends Interest Network',
    description: 'A personal mobile-first platform customized for swift coordination of real life meetups, micro-blog sharing inside encrypted proximity lists, and shared coordinates with high-precision privacy guards.',
    tags: ['Flutter', 'Supabase Auth', 'PostgreSQL'],
    featured: false,
    visualType: 'mobile',
    stats: [
      { label: 'Direct Messages', value: 'End-to-end' },
      { label: 'Client Latency', value: '<20ms' }
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/FadhilNurA'
  },
  {
    id: 'flightbills',
    title: 'Flight and Bills',
    category: 'fullstack',
    brief: 'Group Flight Scheduler & Split-Bill Financial Ledger',
    description: 'A collaborative campus utility enabling travel partners to coordinate flight schedules, auto-calculate dynamic cost division matrices, and settle travel debts with automated invoice rendering.',
    tags: ['JavaScript', 'Vue.js', 'Spring Boot', 'Docker'],
    featured: false,
    visualType: 'dashboard',
    stats: [
      { label: 'Currency Pairs', value: '12+' },
      { label: 'Ledger Audit Speed', value: 'Instant' }
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/FadhilNurA'
  },
  {
    id: 'sizopi',
    title: 'Sizopi',
    category: 'fullstack',
    brief: 'Integrated Information System',
    description: 'Developed a full-stack campus project emphasizing robust database management. Architected efficient relational data structures to support complex CRUD operations and ensure reliable, low-latency integration between the backend services and the user interface.',
    tags: ['Python', 'Django', 'Supabase'],
    featured: false,
    visualType: 'browser',
    stats: [
      { label: 'Processing Speed', value: '88ms/file' },
      { label: 'Accuracy Check', value: '99.5%' }
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/FadhilNurA'
  },
  {
    id: 'qrypto',
    title: 'QRypto DApp',
    category: 'web3',
    brief: 'On-Chain Secure Cryptographic QR Ticket Creator',
    description: 'A decentralized utility software verifying peer tickets and luxury catalog origins by encoding unique ECDSA digital signatures inside quick response matrix symbols linked on-chain.',
    tags: ['Solidity', 'Next.js'],
    featured: false,
    visualType: 'mobile',
    stats: [
      { label: 'Block Confirms', value: '<12s' },
      { label: 'Auth Success Rate', value: '100%' }
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/FadhilNurA'
  }
];

export const EXPERIENCE_TIMELINE: Experience[] = [
  {
    id: 'gorgemilang_exp',
    role: 'Lead Programmer',
    company: 'Gor Gemilang Condet',
    period: '2024 - Present',
    description: [
      'Engineered and scaled the high-demand court booking API and calendar state engine, resolving multi-booking overlap bugs completely.',
      'Slashed database query overheads by 40% through indexing optimizations and custom cached state views in Supabase.',
      'Supervised a cross-functional agile design team of developers to refine customer invoices and receipt generation modules.'
    ],
    tags: ['Spring Boot', 'Vue.js', 'Supabase', 'Agile Scrum'],
    type: 'professional'
  },
  {
    id: 'sreui_exp',
    role: 'Web Developer',
    company: 'SRE UI (Society of Renewable Energy UI)',
    period: '2023 - 24',
    description: [
      'Developed interactive renewable energy calculators and high-performance charts visualizing energy indicators across regional test spots.',
      'Maintained the official organization web portal, reaching out to 4,000+ national energy advocates and carbon offset participants.',
      'Integrated frictionless animations and micro-interactions using framer-motion library to boost visitor retention rate by 34%.'
    ],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    type: 'professional'
  },
  {
    id: 'fuki_exp',
    role: 'Staff PSDM',
    company: 'Fuki Fasilkom UI (Forum Ukhuwah & Kajian Islam)',
    period: '2023 - 25',
    description: [
      'Spearheaded internal human resource development strategies, optimizing recruitment steps and training programs for Computer Science cohorts.',
      'Managed structural talent databases tracking participation index metrics, and formulated objective skill upgrades for leadership paths.',
      'Coordinated the deployment and promotion of internal learning materials and community projects.'
    ],
    tags: ['Leadership', 'Strategic Planning', 'People Analytics', 'Community'],
    type: 'organization'
  }
];

