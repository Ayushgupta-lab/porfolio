export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'All' | 'Full-Stack Web' | 'AI Agents & Automation' | 'Web3 & Blockchain';
  githubUrl: string;
  liveUrl: string;
  summary: string;
  tech: string[];
  highlights: string[];
  accent: string;
  badge?: string;
  isFeaturedFour?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  badge: string;
  description: string;
  tags: string[];
  accent: 'cyan' | 'violet' | 'emerald' | 'amber' | 'rose' | 'sky';
  iconName:
    | 'Globe'
    | 'Bot'
    | 'Workflow'
    | 'MessageSquareCode'
    | 'Palette'
    | 'Wrench'
    | 'Film'
    | 'Blocks';
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  gradeOrStatus: string;
  location: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  org: string;
  badge: string;
  detail: string;
  isPrimary?: boolean;
}

export const PORTFOLIO_PROFILE = {
  name: 'Ayush Gupta',
  initials: 'AG',
  currentRole: 'Co-Founder @ Rudraalab (Partnership)',
  companyName: 'Rudraalab',
  headline:
    'Co-Founder @ Rudraalab · B.Tech CSE (3rd Year) · Full-Stack, AI Agents & Web3 Developer',
  availabilityText:
    'Co-Founder @ Rudraalab · 5th Rank — CAUSE 2026 (Bangalore)',
  universityBadge: 'B.Tech CSE (2024–2028) · Medicaps University, Indore',
  bio: 'Currently Co-Founder at Rudraalab (partnership venture) and 3rd-year B.Tech CSE student at Medicaps University, Indore (Grade A). I build full-stack products end-to-end—from Node.js/MongoDB & Next.js systems to Three.js WebGL interfaces, autonomous AI agents, WhatsApp/Telegram chatbots, Web3 smart contracts on Ethereum, rapid bug fixes, and video editing.',
  email: 'ayushgupta7440@gmail.com',
  phoneDisplay: '+91 74891 54070',
  phoneRaw: '7489154070',
  location: 'Indore, India · Hometown: Hanumana, Rewa, MP',
  githubUrl: 'https://github.com/Ayushgupta-lab',
  linkedinUrl: 'https://www.linkedin.com/in/ayush-gupta-872b72331',

  photoUrl: '/ayush-photo.jpg',
  personalWebsiteUrl: '', // Add your personal website URL here later
  youtubeUrl: '', // Add your YouTube channel or Video Editing showreel link here later
  resumePdfUrl: '/Ayush_Gupta_Resume_Fixed.pdf',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-dev',
    title: 'Websites & Full-Stack Dev',
    badge: 'Core Craft',
    description:
      'Production-ready web apps engineered end-to-end with React, Next.js, TypeScript, Node.js, Express, MongoDB Atlas, SQLite, JWT auth, and Razorpay payments.',
    tags: ['React / Next.js', 'TypeScript', 'Node.js & Express', 'MongoDB / SQLite'],
    accent: 'cyan',
    iconName: 'Globe',
  },
  {
    id: 'ai-agents',
    title: 'AI Agents',
    badge: 'Next-Gen AI',
    description:
      'Autonomous goal-driven AI agents with voice & chat interfaces, tool calling, and real-time reasoning using Gemini Live and Claude AI SDK.',
    tags: ['Gemini Live', 'Claude AI SDK', 'Voice Front-Desk', 'Tool Calling'],
    accent: 'violet',
    iconName: 'Bot',
  },
  {
    id: 'ai-automation',
    title: 'AI Automation',
    badge: 'Efficiency',
    description:
      'Automated pipelines connecting APIs, messaging webhooks, ReportLab/PDF & PowerPoint automation, database workflows, and intelligent LLM routing.',
    tags: ['Workflow Pipelines', 'ReportLab / PDF Auto', 'API Orchestration', 'Auto-Sync'],
    accent: 'emerald',
    iconName: 'Workflow',
  },
  {
    id: 'chatbots',
    title: 'Custom Chatbots',
    badge: 'Conversational',
    description:
      'Multi-platform AI chatbots for WhatsApp, Telegram, and healthcare/booking websites—including voice interaction and automated customer replies.',
    tags: ['WhatsApp & Telegram', 'Voice Interaction', 'Booking Bots', 'Blessy AI'],
    accent: 'sky',
    iconName: 'MessageSquareCode',
  },
  {
    id: 'web3-dev',
    title: 'Web3 & Smart Contracts',
    badge: 'Ethereum',
    description:
      'Solidity smart contracts, Hardhat testing, ethers.js integrations, MetaMask wallet auth, ERC-721 soulbound badges, and IPFS credential anchoring.',
    tags: ['Solidity & Hardhat', 'ethers.js', 'MetaMask Auth', 'ERC-721 / IPFS'],
    accent: 'amber',
    iconName: 'Blocks',
  },
  {
    id: 'ui-design',
    title: '3D & Interactive UI Design',
    badge: 'WebGL & GLSL',
    description:
      'Immersive 3D web experiences using Three.js, WebGL particle fields, custom GLSL shaders, scroll choreography, and multi-language (i18n) interfaces.',
    tags: ['Three.js / WebGL', 'GLSL Shaders', 'Responsive UI', 'i18n Support'],
    accent: 'cyan',
    iconName: 'Palette',
  },
  {
    id: 'bug-fixing',
    title: 'Bug Fixes & Tech Ops',
    badge: 'Rapid Rescue',
    description:
      'Fast root-cause debugging across Node/Express APIs, MongoDB/SQLite sync, JWT auth, payment gateways, TypeScript strict errors, and Vercel/Render deployments.',
    tags: ['API Debugging', 'DB & Auth Fixes', 'Vercel / Render', 'Performance'],
    accent: 'rose',
    iconName: 'Wrench',
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    badge: 'Creative Media',
    description:
      'Clean visual storytelling, sharp pacing, hackathon pitch demos, YouTube edits, and short-form reels built to captivate audiences.',
    tags: ['Hackathon Demos', 'YouTube Edits', 'Reels & Shorts', 'Motion Cuts'],
    accent: 'violet',
    iconName: 'Film',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hostelhub',
    title: 'HostelHub — Hostel Management Platform',
    subtitle: '5th Rank · CAUSE 2026 Global Open Innovation Challenge, Bangalore',
    category: 'Full-Stack Web',
    githubUrl: 'https://github.com/Ayushgupta-lab/hostelhub',
    liveUrl: '',
    badge: '5th Rank · Bangalore',
    isFeaturedFour: true,
    summary:
      'Award-winning hostel platform (Team Mess Mind Innovators) with Student, Warden & Admin dashboards on real backend APIs, Aadhaar KYC flow, Hindi/Marathi/English i18n, equal credit-deduction food voting, and an immersive 3D Three.js + GLSL landing page.',
    tech: ['Node.js', 'Express', 'MongoDB Atlas', 'JWT', 'Three.js', 'GLSL', 'i18n', 'Render'],
    highlights: [
      'Ranked 5th at CAUSE 2026 Global Open Innovation Challenge, CMR University, Bangalore',
      'Role-based dashboards (Student, Warden, Admin) with Aadhaar KYC & 3-language support',
      'Equal credit-deduction food voting + 3D WebGL particle/shader landing page',
    ],
    accent: '#10b981',
  },
  {
    id: 'booking',
    title: 'MediCare / HealthSync Booking Portal',
    subtitle: 'Online Hospital Appointment & Emergency Slot System',
    category: 'Full-Stack Web',
    githubUrl: 'https://github.com/Ayushgupta-lab/booking',
    liveUrl: 'https://booking-six-ruby.vercel.app',
    badge: 'Live on Vercel',
    isFeaturedFour: true,
    summary:
      'Healthcare appointment platform with patient authentication, live doctor slot booking, instant emergency priority slot shifting, and dual SQLite + MongoDB Atlas persistence (paired with HealthSync multi-role & Blessy AI voice chatbot design).',
    tech: ['Node.js 22', 'Express', 'MongoDB Atlas', 'SQLite', 'Nodemailer', 'JavaScript'],
    highlights: [
      'Real-time doctor slot selection, CRUD & emergency priority shifting',
      'Dual local SQLite + cloud MongoDB Atlas database persistence',
      'Designed around Patient, Doctor & Admin flows + Blessy AI voice assistant',
    ],
    accent: '#00f0ff',
  },
  {
    id: 'movie',
    title: 'CineNova — Movie Ticket Booking Platform',
    subtitle: 'Concurrency-Safe Seat Map, Razorpay & Digital QR Tickets',
    category: 'Full-Stack Web',
    githubUrl: 'https://github.com/Ayushgupta-lab/MOvie',
    liveUrl: 'https://movie-omega-drab.vercel.app',
    badge: 'Live on Vercel',
    isFeaturedFour: true,
    summary:
      'Production-grade cinema ticketing system featuring a curved screen seat map, concurrency-safe holds, Razorpay payment checkout, QR code digital passes, CineNova Plus VIP, and admin panels.',
    tech: ['TypeScript', 'Express', 'React', 'MongoDB', 'Razorpay', 'JWT', 'QR Code', 'Zod'],
    highlights: [
      'Interactive curved screen seat selection with atomic holds',
      'Razorpay payment gateway integration & QR e-ticket generation',
      'Metro city discovery, trailer modal & VIP promo campaigns',
    ],
    accent: '#8b5cf6',
  },
  {
    id: 'mitocondria',
    title: 'Suryo (Mitocondria) — AI Front-Desk Agent',
    subtitle: 'Real-Time AI Voice & Chat Customer Front Desk',
    category: 'AI Agents & Automation',
    githubUrl: 'https://github.com/ayushparmarias2-sudo/mitocondria',
    liveUrl: 'https://suryo-eight.vercel.app',
    badge: 'Live AI Demo',
    isFeaturedFour: true,
    summary:
      'Autonomous AI voice & chat front-desk platform ("The front desk that never misses a customer") built with Next.js 16, React 19, Gemini Live, Claude AI, Neon pgvector, automated business onboarding, storefront, and eval scorecard.',
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Gemini Live', 'Claude AI', 'Drizzle ORM', 'Neon pgvector'],
    highlights: [
      'Live voice call simulation & conversational front-desk AI agent',
      'Automated business onboarding + store integration',
      'Built-in eval scorecard (37/43 passing) & 25 automated Vitest tests',
    ],
    accent: '#f59e0b',
  },
  {
    id: 'sanchalak',
    title: 'Sanchalak — Railway Maintenance Planner',
    subtitle: 'Cross-Department Traffic Window & Block Optimizer',
    category: 'Full-Stack Web',
    githubUrl: 'https://github.com/Ayushgupta-lab',
    liveUrl: '',
    badge: 'Operations Tool',
    summary:
      'Unified operations dashboard for Electrical, Engineering, and Signal railway departments that identifies lowest-traffic maintenance windows and flags coordinated blocks to minimize downtime and cost.',
    tech: ['JavaScript', 'Operations Dashboard', 'Scheduling Logic'],
    highlights: [
      'Synchronizes Electrical, Engineering & Signal departments in one UI',
      'Automated conflict & overlap detection to cut track downtime',
    ],
    accent: '#38bdf8',
  },
  {
    id: 'whatsapp-telegram-bot',
    title: 'WhatsApp & Telegram AI Auto-Reply Bot',
    subtitle: 'Multi-Platform Conversational Automation',
    category: 'AI Agents & Automation',
    githubUrl: 'https://github.com/Ayushgupta-lab',
    liveUrl: '',
    badge: 'AI Messaging',
    summary:
      'Automated AI messaging responder built to handle incoming customer queries intelligently across both WhatsApp and Telegram messaging APIs.',
    tech: ['AI Agents', 'WhatsApp API', 'Telegram Bot API', 'Node.js / Python'],
    highlights: [
      'Unified automated response pipeline across WhatsApp & Telegram',
      'Real-time message handling with extensible AI prompt logic',
    ],
    accent: '#10b981',
  },
  {
    id: 'chaincert',
    title: 'ChainCert — On-Chain Resume & Certificate Registry',
    subtitle: 'Instant Recruiter Credential Verification on Ethereum',
    category: 'Web3 & Blockchain',
    githubUrl: 'https://github.com/Ayushgupta-lab',
    liveUrl: '',
    badge: 'Solidity · Hardhat',
    summary:
      'Decentralized verification registry that anchors cryptographic IPFS hashes of resumes and certificates on-chain so recruiters can authenticate credentials with a single lookup.',
    tech: ['Solidity', 'Hardhat', 'IPFS Hashing', 'Ethereum'],
    highlights: [
      'Tamper-proof on-chain certificate hash anchoring',
      'Single-lookup credential verification workflow for recruiters',
    ],
    accent: '#f43f5e',
  },
  {
    id: 'grievancechain',
    title: 'GrievanceChain — Hostel SLA Complaint Tracker',
    subtitle: 'Immutable On-Chain Deadlines & Auto-Escalation',
    category: 'Web3 & Blockchain',
    githubUrl: 'https://github.com/Ayushgupta-lab',
    liveUrl: '',
    badge: 'Solidity · Hardhat',
    summary:
      'Smart-contract complaint accountability system where student tickets receive immutable timestamps and SLA deadlines—auto-escalating to the admin if unresolved by the warden in time.',
    tech: ['Solidity', 'Hardhat', 'Node.js', 'MetaMask'],
    highlights: [
      'Immutable timestamp + enforceable SLA deadline in smart contract',
      'Automated escalation logic from warden to admin',
    ],
    accent: '#a855f7',
  },
  {
    id: 'eventpass',
    title: 'EventPass — Soulbound Participation Badges',
    subtitle: 'ERC-721 Non-Transferable Attendance Proofs',
    category: 'Web3 & Blockchain',
    githubUrl: 'https://github.com/Ayushgupta-lab',
    liveUrl: '',
    badge: 'ERC-721 · ethers.js',
    summary:
      'QR check-in Web3 ticketing and badge issuer minting non-transferable ERC-721 soulbound tokens so students maintain a verifiable on-chain record of hackathons and tech events attended.',
    tech: ['Solidity', 'ERC-721 Soulbound', 'ethers.js', 'QR Check-in'],
    highlights: [
      'Non-transferable soulbound ERC-721 attendance badges',
      'Fast organizer QR check-in flow powered by ethers.js',
    ],
    accent: '#06b6d4',
  },
  {
    id: 'railblock-ledger',
    title: 'RailBlock Ledger — On-Chain Block Coordination',
    subtitle: 'Decentralized Extension of Sanchalak',
    category: 'Web3 & Blockchain',
    githubUrl: 'https://github.com/Ayushgupta-lab',
    liveUrl: '',
    badge: 'Solidity · Hardhat',
    summary:
      'Extends Sanchalak onto Ethereum: Electrical, Engineering, and Signal departments commit maintenance windows on-chain, and the smart contract flags overlaps for coordinated scheduling.',
    tech: ['Solidity', 'Hardhat', 'JavaScript Dashboard', 'Smart Contracts'],
    highlights: [
      'Transparent multi-department maintenance commitment ledger',
      'Smart contract overlap flagging for joint track blocks',
    ],
    accent: '#f59e0b',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'medicaps',
    institution: 'Medicaps University, Indore',
    degree: 'B.Tech, Computer Science & Engineering',
    period: '2024 – 2028 (3rd Year)',
    gradeOrStatus: 'Grade: A',
    location: 'Indore, Madhya Pradesh',
    highlights: [
      'Currently serving as Co-Founder @ Rudraalab (Partnership) alongside B.Tech CSE studies',
      'Active participant in 5+ college/national hackathons, AWS, MetaMask, Solana & Web3 events',
    ],
  },
  {
    id: 'class-12',
    institution: 'Emerald Heights Higher Secondary School',
    degree: 'Class XII (Higher Secondary)',
    period: 'Senior Secondary',
    gradeOrStatus: 'Grade: A',
    location: 'Hanumana, Rewa, Madhya Pradesh',
    highlights: [
      'Completed Class XII board examinations with Grade A distinction',
    ],
  },
  {
    id: 'class-10',
    institution: 'Emerald Heights Higher Secondary School',
    degree: 'Class X (High School)',
    period: 'Secondary',
    gradeOrStatus: 'Grade: A+',
    location: 'Hanumana, Rewa, Madhya Pradesh',
    highlights: [
      'Completed Class X board examinations with Grade A+ distinction',
    ],
  },
];

// Primary highlight: 5th Rank Bangalore
export const FEATURED_ACHIEVEMENT: AchievementItem = {
  id: 'cause-2026',
  title: '5th Rank — CAUSE 2026 Global Open Innovation Challenge',
  org: 'CMR University, Bangalore',
  badge: '5th Rank · Bangalore',
  isPrimary: true,
  detail:
    'Secured 5th Rank in Bangalore with Team Mess Mind Innovators for building HostelHub (3D Three.js + Node.js/MongoDB + Aadhaar KYC + equal-credit food voting).',
};

// Modest secondary hackathon participation points (kept subtle, not over-highlighted)
export const HACKATHON_PARTICIPATIONS: string[] = [
  '5+ College & National Hackathons Participated (Medicaps University & external sprints)',
  'Participant — Python Hackathon (rapid prototyping & backend scripting)',
  'Shortlisted — SISH / SIH (idea submission shortlist, non-ranked)',
];

export const CERTIFICATIONS = [
  { name: 'Salesforce Certification', issuer: 'Salesforce' },
  { name: 'Web Development & Web3', issuer: 'Udemy' },
  { name: 'Java Programming', issuer: 'Scaler' },
  { name: 'R Studio Certification', issuer: 'R Studio' },
];

export const TECH_EVENTS = [
  'MetaMask Web3 Event',
  'Solana Ecosystem Event',
  'Blockchain & Web3 Meetups',
  'AWS Cloud Event @ Medicaps University',
];

export const TECH_CONSTELLATION_NODES = [
  { label: 'Rudraalab (Co-Founder)', group: 'Web' },
  { label: 'React / Next.js 16', group: 'Web' },
  { label: 'TypeScript & JS', group: 'Web' },
  { label: 'Node.js / Express', group: 'Web' },
  { label: 'Gemini Live & Claude', group: 'AI' },
  { label: 'AI Agents & Automation', group: 'AI' },
  { label: 'WhatsApp / Telegram Bots', group: 'AI' },
  { label: 'Solidity & Hardhat', group: 'Web3' },
  { label: 'ethers.js / MetaMask', group: 'Web3' },
  { label: 'Three.js / WebGL / GLSL', group: 'Design' },
  { label: 'Bug Fixing & Deployments', group: 'Ops' },
  { label: 'Video Editing & Reels', group: 'Media' },
];
