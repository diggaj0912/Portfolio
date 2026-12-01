/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PROFILE CONFIG — the single source of truth for every word on the site.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Edit this file to update experience, projects, achievements, links, etc.
 *  No component needs to change.
 *
 *  Conventions
 *  • Empty strings ('') and empty arrays are simply NOT rendered — the site never
 *    shows a placeholder button or a broken link.
 *  • `hidden: true` keeps an entry in the file but off the site.
 *  • Comments tagged  // TODO(confirm)  mark facts taken from your brief that are
 *    not yet backed by your resume / GitHub. Verify them, then delete the tag.
 *  • Comments tagged  // TODO(missing)  mark information that could not be found.
 *  • Source legend:  [resume] = Resume.pdf (Oct 2026)  [github] = github.com/diggaj0912
 *                    [brief]  = your written brief      [photo]  = your photo files
 *
 *  See CONTENT_INVENTORY.md for the full verified / to-confirm / missing list.
 */

export type Link = { label: string; href: string };

export type Experience = {
  id: string;
  org: string;
  role: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
  stack: string[];
  /** Optional measurable outcomes. Only add numbers you can stand behind. */
  metrics?: { value: string; label: string }[];
  current?: boolean;
  hidden?: boolean;
};

export type ProjectStatus = 'live' | 'shipped' | 'research' | 'in-development' | 'venture';

export type Project = {
  id: string;
  name: string;
  tagline: string;
  category: string;
  status: ProjectStatus;
  problem: string;
  description: string;
  contribution: string;
  features?: { label: string; done: boolean }[];
  stack: string[];
  repo?: string;
  demo?: string;
  /** Path under /public, e.g. '/images/project-x.webp'. Leave empty for the generated cover. */
  image?: string;
  accent: string;
  featured?: boolean;
  hidden?: boolean;
};

export const profile = {
  // ────────────────────────────────────────────────────────────── identity
  name: 'Diggaj Sharma',
  firstName: 'Diggaj',
  lastName: 'Sharma',
  /** Short role line used in the hero eyebrow, page title and OG tags. */
  roles: ['AI Engineer', 'Developer Advocate', 'Founder', 'Community Builder'],
  headline: 'AI Engineer · Developer Advocate · Founder',
  /** Verified current position. [resume] */
  currentRole: 'Forward Deployed Engineer',
  currentCompany: 'Snorkel AI',
  location: 'Gurugram, India', // [github profile location]
  availability: 'Open to conversations on AI, DevRel and founder collaborations', // edit freely

  /** Hero copy */
  hero: {
    titleLines: ['I build AI products —', 'and the communities', 'that ship them.'],
    intro:
      'Forward Deployed Engineer at Snorkel AI, taking LLM systems from prototype to production with enterprise engineering teams. Outside the day job I run Driftsman, help organise hackathons, and mentor the next wave of builders.',
  },

  /** The personal-brand line, used in About + LinkedIn copy. */
  manifesto:
    'I don’t just build technology. I build products, empower developer communities, create opportunities, and turn ideas into execution.',

  /** One-paragraph intro written for LinkedIn "About" / recruiter messages. Copy-paste ready. */
  linkedinIntro:
    'AI engineer and developer advocate. Forward Deployed Engineer at Snorkel AI, building LLM-powered solutions and enterprise integrations in Python, Java and modern LLM APIs. Founder of Driftsman, national-level hackathon winner, and a community lead across the Google, Microsoft and ASI:One developer ecosystems — mentoring and judging hackathons and helping run developer events from 150 to 500 participants.',

  // ────────────────────────────────────────────────────────────── links
  email: 'diggaj912@gmail.com', // [resume] — swap for a professional domain email when you have one
  socials: {
    linkedin: 'https://www.linkedin.com/in/diggajsharma-575110266', // [resume]
    github: 'https://github.com/diggaj0912', // [resume]
    x: '', // TODO(missing): your X / Twitter profile URL — the icon appears automatically once set
  },
  resumeUrl: '/resume.pdf', // [resume] NOTE: this public file includes your phone number
  /**
   * Contact form delivery. Leave empty to open the visitor's email client with the
   * message pre-filled (works with zero backend). Paste a Formspree / Getform endpoint
   * (e.g. 'https://formspree.io/f/xxxxxx') to receive messages directly instead.
   */
  contactFormEndpoint: '',

  // ────────────────────────────────────────────────────────────── about
  about: {
    paragraphs: [
      'I’m an AI engineer who works where models meet real users. At Snorkel AI I build LLM-powered solutions and enterprise integrations, sitting with client engineering teams to turn business requirements into features that hold up in production — then debugging the pipelines until they are fast and reliable.',
      'Before that I shipped full-stack features for a trading platform at nQ-Swap, built internal application modules at DRDO, and delivered client web apps as a freelancer across React, Next.js, Node.js and Spring Boot. My AI work spans agents, compliance automation and medical-imaging research.',
      'The other half of my work is people. I’ve won a national hackathon, mentored and judged dozens more, helped run developer events for hundreds of participants, and lead communities across the Google, Microsoft and ASI:One ecosystems. I also founded Driftsman, a custom merchandise company — because shipping a business teaches you things code never will.',
    ],
    pillars: [
      { title: 'Ship AI to production', body: 'LLM applications, agents and integrations that survive contact with enterprise reality.' },
      { title: 'Grow developer ecosystems', body: 'Workshops, hackathons and communities that turn curious students into builders.' },
      { title: 'Build businesses', body: 'From a custom apparel venture to hackathon products built in 18 hours.' },
    ],
  },

  // ────────────────────────────────────────────────────────────── headline stats (hero strip + achievements)
  stats: [
    { value: 1, suffix: '', label: 'National hackathon win', note: 'CodeSangam 2024' }, // TODO(confirm) name [brief]; resume: "National-level Hackathon Winner"
    { value: 20, suffix: '+', label: 'Hackathons mentored' }, // TODO(confirm) [brief]
    { value: 10, suffix: '+', label: 'Hackathons judged' }, // TODO(confirm) [brief]
    { value: 30, suffix: '+', label: 'Companies served by Driftsman' }, // TODO(confirm) [brief]
  ],

  // ────────────────────────────────────────────────────────────── experience
  experience: [
    {
      id: 'snorkel',
      org: 'Snorkel AI',
      role: 'Forward Deployed Engineer', // [resume]. Your brief also mentions "Developer Advocate" — use one title consistently with LinkedIn.
      period: 'Feb 2026 — Present',
      location: 'Remote · San Francisco, USA',
      type: 'Full-time', // TODO(confirm) employment type
      current: true,
      summary:
        'Embedded with enterprise client teams to design, build and harden LLM-powered applications in production.',
      highlights: [
        'Build and deploy LLM-powered solutions and enterprise integrations for client projects using Python, Java and LLM APIs.',
        'Work directly with client engineering teams to translate business requirements into production-ready features.',
        'Debug and optimize LLM application pipelines and backend services, improving latency, reliability and throughput.',
      ],
      stack: ['Python', 'Java', 'LLM APIs', 'Backend services'],
    },
    {
      id: 'nqswap',
      org: 'nQ-Swap',
      role: 'Full Stack Developer Intern', // [resume]. Brief mentions Developer Relations — add it here if it was part of the role.
      period: 'Nov 2025 — Feb 2026',
      location: 'Remote · Nigeria',
      type: 'Internship',
      summary: 'Built product features across the stack for a trading platform.',
      highlights: [
        'Developed full-stack features supporting trading workflows using React, JavaScript and Node.js.',
        'Built and integrated REST APIs for trading data, user authentication and backend communication.',
        'Tested, debugged and optimized platform features, improving reliability and responsiveness.',
      ],
      stack: ['React', 'JavaScript', 'Node.js', 'REST APIs'], // Vue.js omitted — not in resume. TODO(confirm)
    },
    {
      id: 'freelance',
      org: 'Freelance',
      role: 'Full Stack Developer',
      period: 'Jan 2025 — Present',
      location: 'India',
      type: 'Independent',
      summary: 'Design and delivery of full-stack web applications for clients, end to end.',
      highlights: [
        'Designed and delivered full-stack web applications using React, Next.js, Node.js and Java Spring Boot.',
        'Built REST APIs with authentication and database integration; deployed on GCP and Azure with tuned caching and queries.',
      ],
      stack: ['React', 'Next.js', 'Node.js', 'Spring Boot', 'GCP', 'Azure'],
    },
    {
      id: 'drdo',
      org: 'DRDO',
      role: 'Full Stack Developer Intern',
      period: 'Jul 2024 — Dec 2024',
      location: 'Delhi, India',
      type: 'Internship',
      summary: 'Full-stack modules for internal project requirements at India’s Defence Research & Development Organisation.',
      highlights: [
        'Developed full-stack application modules and REST APIs with database backends for internal projects.',
        'Collaborated with the team to test, document and deploy features, reducing manual effort.',
      ],
      stack: ['REST APIs', 'Databases', 'Full stack'],
    },
    {
      id: 'driftsman',
      org: 'Driftsman',
      role: 'Founder',
      period: '', // TODO(missing): founding date
      location: 'India',
      type: 'Venture',
      summary:
        'Founder-led premium custom merchandise and apparel brand serving both companies (B2B) and individual customers (D2C).',
      highlights: [
        'Built the business from zero — product, sourcing, sales and delivery.',
        'Trusted by 30+ companies for custom merchandise.', // TODO(confirm) [brief]
        'Building a full e-commerce storefront with Next.js, Prisma, Stripe and NextAuth.', // [local project files]
      ],
      metrics: [{ value: '30+', label: 'company customers' }], // TODO(confirm)
      stack: ['Entrepreneurship', 'B2B sales', 'Operations', 'Next.js'],
    },
  ] satisfies Experience[] as Experience[],

  // ────────────────────────────────────────────────────────────── skills
  skills: [
    {
      category: 'AI & LLM Engineering',
      blurb: 'Shipping LLM systems that hold up in production.',
      items: ['Python', 'LLM APIs', 'Claude API', 'OpenAI API', 'Gemini API', 'Groq', 'Generative AI', 'AI Agents', 'Prompt Engineering', 'Machine Learning'],
    },
    {
      category: 'Product Engineering',
      blurb: 'Full-stack, from interface to database.',
      items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Node.js', 'FastAPI', 'Java', 'Spring Boot', 'Tailwind CSS', 'HTML & CSS', 'SQL'],
    },
    {
      category: 'Data, Cloud & DevOps',
      blurb: 'Infrastructure that scales past the demo.',
      items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Firebase', 'GCP', 'Azure', 'Docker', 'Kubernetes', 'GitHub Actions', 'Git & GitHub', 'REST APIs'],
    },
    {
      category: 'Developer Relations',
      blurb: 'Helping developers succeed with technology.',
      items: ['Developer Advocacy', 'Technical Writing', 'Community Building', 'Technical Workshops', 'Hackathon Management', 'Mentoring', 'Public Speaking'],
    },
  ],

  // ────────────────────────────────────────────────────────────── projects
  projects: [
    {
      id: 'complianceiq',
      name: 'ComplianceIQ',
      tagline: 'An AI agent that turns raw transactions into audit-ready GST filings.',
      category: 'AI Agent · FinTech',
      status: 'shipped',
      featured: true,
      problem:
        'Indian businesses lose time and money to GST filing errors and missed Input Tax Credit. Tax teams manually parse CSVs and calculate liabilities across five tax slabs.',
      description:
        'A conversational compliance agent: upload a transaction CSV, and a rules engine categorises every line across the 0/5/12/18/28% slabs, AI optimises ITC utilisation, flags anomalies, generates invoices and PDF reports, and answers questions like “What is my net GST payable this month?” — with every action written to an immutable audit trail.',
      contribution: 'Built from scratch in an 18-hour hackathon sprint with Team Tri Logic.',
      features: [
        { label: 'GST calculation across all five slabs', done: true },
        { label: 'AI compliance Q&A agent', done: true },
        { label: 'ITC optimisation & anomaly detection', done: true },
        { label: 'Invoice generation & PDF reports', done: true },
        { label: 'Immutable audit trail', done: true },
      ],
      stack: ['React', 'Vite', 'Tailwind CSS', 'FastAPI', 'SQLAlchemy', 'Groq · LLaMA 3.3 70B'],
      repo: 'https://github.com/diggaj0912/ComplianceIQ',
      demo: '', // TODO(missing): deployed URL
      accent: '#7c6cff',
    },
    {
      id: 'uptohack',
      name: 'UpToHack',
      tagline: 'One platform for developer events, careers and community.',
      category: 'Community Platform · AI',
      status: 'in-development',
      featured: true,
      problem:
        'Student developer communities juggle a dozen tools — forms for registration, WhatsApp for updates, design tools for certificates — and members get no career support in between events.',
      description:
        'An AI-powered community platform (live preview as “NexStart AI Platform”) that brings event discovery and management together with career tools: an ATS-friendly resume builder and a Gemini-powered AI interviewer, plus judging workflows for hackathons. Companion builds cover certificates and bulk WhatsApp communication.',
      contribution: 'Product design and full-stack development across the platform and its companion services.',
      features: [
        { label: 'Event discovery & management', done: true },
        { label: 'ATS resume builder', done: true },
        { label: 'AI interviewer (Gemini)', done: true },
        { label: 'Hackathon judging module', done: true },
        { label: 'Event creation & certificates (companion app)', done: true },
        { label: 'Bulk WhatsApp campaigns (companion service)', done: true },
        { label: 'Unified platform integrating all modules', done: false },
      ],
      stack: ['TypeScript', 'React', 'Vite', 'Gemini API', 'Prisma', 'Firebase', 'Next.js'],
      repo: 'https://github.com/diggaj0912/Uptohack-1',
      demo: 'https://uptohack-1.vercel.app',
      accent: '#22d3ee',
    },
    {
      id: 'nyayagpt',
      name: 'NyayaGPT',
      tagline: 'An AI junior associate for Indian lawyers.',
      category: 'Generative AI · LegalTech',
      status: 'live',
      featured: true,
      problem:
        'Legal research, judgment summaries and first drafts consume most of a junior lawyer’s week — and generic chatbots don’t cite Indian law.',
      description:
        'A legal workspace for Indian practitioners: research chat with inline citations to Acts and rulings, a judgment summariser that splits facts, issues, arguments and ratio decidendi, a draft generator for NDAs, notices and agreements, and a citation-graph explorer for precedents — all on one canvas.',
      contribution: 'Designed and built the product end to end.',
      stack: ['JavaScript', 'LLM APIs', 'Vercel'],
      repo: 'https://github.com/diggaj0912/nyayagpt',
      demo: 'https://nyayagpt-phi.vercel.app',
      accent: '#3b82f6',
    },
    {
      id: 'vedaai',
      name: 'VedaAI',
      tagline: 'AI assessment creator for teachers.',
      category: 'Generative AI · EdTech',
      status: 'live',
      featured: true,
      problem: 'Teachers spend hours writing balanced question papers by hand.',
      description:
        'Teachers upload study material, choose question types and marks, and get a structured, sectioned question paper with difficulty tags. LLM output is never rendered raw — it’s parsed and validated against a schema, generated by queue workers and streamed back over WebSockets, then exported as PDF.',
      contribution: 'Full-stack build: queue-based AI orchestration, schema validation and real-time UI.',
      stack: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Redis', 'BullMQ', 'Socket.IO'],
      repo: 'https://github.com/diggaj0912/VedaAI',
      demo: 'https://veda-ai-ivory.vercel.app',
      accent: '#a855f7',
    },
    {
      id: 'dental-age',
      name: 'Dental Age Estimation',
      tagline: 'Dual-pipeline AI on panoramic X-rays.',
      category: 'Research · Medical Imaging',
      status: 'research',
      problem: 'Estimating age from dental X-rays is slow, manual and subjective.',
      description:
        'Research under Dr. Mukesh Kumar (HOD Engineering, Gurugram University) on a dual-pipeline AI framework that estimates dental age from anonymised panoramic X-rays, improving reliability through automated image analysis and machine learning.',
      contribution: 'Research collaborator, Sep 2025 — present.',
      stack: ['Python', 'Computer Vision', 'Machine Learning'],
      accent: '#14b8a6',
    },
    {
      id: 'market-scanner',
      name: 'Indian Market Scanner',
      tagline: 'Ranks NSE/BSE stocks with a calibrated ML ensemble.',
      category: 'Machine Learning · Finance',
      status: 'shipped',
      problem: 'Retail investors lack a transparent, data-driven way to screen the whole market.',
      description:
        'A scanner that scores the full NSE/BSE universe across technicals, fundamentals, sentiment and risk, with a RandomForest / XGBoost / LightGBM / CatBoost ensemble, walk-forward backtesting and a Streamlit dashboard — with explicit, honest disclaimers about what models can’t predict.',
      contribution: 'Designed and built the data pipeline, models and dashboard.',
      stack: ['Python', 'XGBoost', 'LightGBM', 'CatBoost', 'pandas', 'Streamlit'],
      repo: 'https://github.com/diggaj0912/forex-trading-ai',
      accent: '#f59e0b',
    },
    {
      id: 'keploy',
      name: 'Keploy DevRel Tutorials',
      tagline: 'Developer docs written from a real first run.',
      category: 'Developer Relations · Docs',
      status: 'live',
      problem: 'Quickstarts break in ways official docs never mention.',
      description:
        'Two hands-on documentation sites for recording and replaying API tests with Keploy (Gin + Redis, Echo + PostgreSQL) — written from an actual first attempt, including the Docker networking, Go-version and RESP2/RESP3 errors hit along the way and how each was fixed.',
      contribution: 'Authored, designed and shipped both tutorials.',
      stack: ['Next.js', 'MDX', 'Tailwind CSS', 'Go', 'Docker'],
      repo: 'https://github.com/diggaj0912/keploy-devrel-tutorial',
      demo: 'https://keploy-devrel-tutorial.vercel.app',
      accent: '#ec4899',
    },
    {
      id: 'driftsman-venture',
      name: 'Driftsman',
      tagline: 'Premium custom merchandise for teams and brands.',
      category: 'Venture · D2C / B2B',
      status: 'venture',
      problem: 'Companies want merchandise their people actually wear — not forgettable giveaways.',
      description:
        'A founder-led custom apparel and merchandise business selling to companies and individual customers. 30+ companies have purchased Driftsman products. A full e-commerce storefront is in development.', // TODO(confirm) 30+
      contribution: 'Founder — product, sourcing, sales, operations and technology.',
      features: [
        { label: 'B2B custom merchandise orders', done: true },
        { label: 'E-commerce storefront (Next.js, Prisma, Stripe)', done: false },
      ],
      stack: ['Entrepreneurship', 'Sales', 'Operations', 'Next.js'],
      demo: '', // TODO(missing): Driftsman website / Instagram URL
      accent: '#f97316',
    },
    // ── Projects from your brief that could not be verified. Fill in and set hidden:false.
    {
      id: 'voxai',
      name: 'VoxAI',
      tagline: '', // TODO(missing): no repository or documentation found
      category: 'AI',
      status: 'shipped',
      problem: '',
      description: '',
      contribution: '',
      stack: [],
      accent: '#7c6cff',
      hidden: true,
    },
    {
      id: 'climbly',
      name: 'Climbly AI',
      tagline: '', // TODO(missing): no repository or documentation found
      category: 'AI',
      status: 'shipped',
      problem: '',
      description: '',
      contribution: '',
      stack: [],
      accent: '#7c6cff',
      hidden: true,
    },
    // AI phishing detector — omitted: no implementation found. Add it here if one exists.
  ] satisfies Project[] as Project[],

  // ────────────────────────────────────────────────────────────── achievements
  achievements: {
    /** Wins only. Never mix with participation / judging / mentoring. */
    wins: [
      {
        title: 'National Hackathon Winner',
        event: 'CodeSangam 2024', // TODO(confirm) event name [brief]; resume confirms "National-level Hackathon Winner"
        year: '2024',
        detail: 'Recognised as a winner at a national-level hackathon.', // TODO(confirm) add placement (e.g. 1st place) if applicable
      },
    ],
    mentoring: { count: '20+', label: 'Hackathons mentored', detail: 'Guiding teams from idea to demo — scoping, architecture, and pitch.' }, // TODO(confirm)
    judging: { count: '10+', label: 'Hackathons judged', detail: 'Evaluating technical depth, execution and impact.' }, // TODO(confirm)
    /** Events you helped organise or support — participant counts are approximate. */
    organised: [
      { name: 'Techstasy 2.0', participants: 500 }, // TODO(confirm) [brief]
      { name: 'Hackfest', participants: 200 }, // TODO(confirm)
      { name: 'Techstasy 1.0', participants: 200 }, // TODO(confirm)
      { name: 'Buildathon · HackVerse · CodeRush', participants: 200 }, // TODO(confirm)
      { name: 'Hackstasy', participants: 150 }, // TODO(confirm)
    ],
    organisedRole: 'Organising & support team', // TODO(confirm) your role on these events
  },

  // ────────────────────────────────────────────────────────────── community & leadership
  community: [
    { org: 'ASI:One', role: 'Community Lead, Gurugram', source: 'resume', detail: 'Leading the Gurugram chapter of the ASI:One AI community.' },
    { org: 'GDG on Campus · Gurugram University', role: 'PR Specialist', source: 'resume', detail: 'Communications and outreach for the campus Google Developer Group.' }, // TODO(confirm) brief says PR Head / Vice President
    { org: 'Microsoft Learn', role: 'Student Ambassador', source: 'resume', detail: 'Campus outreach and workshops across the Microsoft developer stack.' },
    { org: 'Google', role: 'Student Ambassador', source: 'resume', detail: 'Representing Google developer programmes on campus.' },
    { org: 'Google Cloud Arcade', role: 'Facilitator', source: 'brief', detail: 'Guiding learners through hands-on Google Cloud labs.' }, // TODO(confirm)
    { org: 'Builder Space', role: 'Community Manager', source: 'brief', detail: 'Community programmes for Web3 builders.' }, // TODO(confirm) — GitHub README says "core team"
    { org: 'Byte Brigade · Dezhub', role: 'Core Team', source: 'brief', detail: 'Core team for student developer communities.' }, // TODO(confirm)
    { org: 'DevStorm', role: 'Founder', source: 'github', detail: 'Founded a developer community initiative.' }, // TODO(confirm) details
    { org: 'Agent Run', role: 'Core Team', source: 'github', detail: 'Core team member.' }, // TODO(confirm) details
  ],

  // ────────────────────────────────────────────────────────────── events & speaking
  /** Ecosystems you've run or supported events with. Add a role to show it. */
  ecosystems: [
    { name: 'Google Developer Groups', role: '' },
    { name: 'Salesforce Agentforce', role: '' }, // TODO(confirm) your role
    { name: 'Chainlink · Builder Space', role: '' },
    { name: 'MetaMask', role: '' },
    { name: 'GitHub Copilot', role: '' },
    { name: 'ThoughtWorks', role: '' },
    { name: 'Microsoft Learn', role: '' },
    { name: 'Google Cloud', role: '' },
  ],
  /** Event photographs. Photos are in /public/images (generated by `npm run images`). */
  gallery: [
    {
      src: '/images/event-group',
      alt: 'Hundreds of participants gathered for a group photo at a developer event hosted at Nagarro',
      caption: 'Developer community event at Nagarro', // TODO(confirm) event name and your role
      date: 'Sep 2026',
      wide: true,
    },
    { src: '/images/event-winners', alt: 'Winning teams on stage holding trophies', caption: 'Winners on stage', date: 'Sep 2026' },
    { src: '/images/event-award-1', alt: 'Trophy presentation on stage', caption: 'Award ceremony', date: 'Sep 2026' },
    { src: '/images/event-award-3', alt: 'Speaker with microphone presenting an award', caption: 'Closing ceremony', date: 'Sep 2026' },
  ],

  // ────────────────────────────────────────────────────────────── education
  education: [
    {
      school: 'Gurugram University',
      degree: 'B.Tech in Artificial Intelligence',
      period: '2020 — 2024', // [resume] TODO(confirm): your GitHub README says "3rd year student" — reconcile
      detail: 'CGPA 8.2 / 10', // [resume]
      location: 'Gurugram, India',
    },
  ],
  certifications: [
    { name: 'Google Cloud Certified — Professional Cloud Architect', issuer: 'Google Cloud', url: '' }, // [resume] add credential URL
    { name: 'Python in Data Science', issuer: '', url: '' }, // [resume] TODO(missing) issuer
  ],

  // ────────────────────────────────────────────────────────────── beyond code
  beyond: [
    { title: 'Building companies', body: 'Driftsman taught me sales, sourcing and the discipline of shipping to paying customers.' },
    { title: 'Leading communities', body: 'From campus GDGs to ASI:One Gurugram — creating rooms where developers learn faster together.' },
    { title: 'Running events', body: 'Hackathons and tech fests from 150 to 500 participants, from first sponsor call to final demo.' },
    { title: 'Mentoring builders', body: 'Twenty-plus hackathons spent helping teams scope, build and pitch.' },
    { title: 'Exploring frontier AI', body: 'Agents, LLM tooling and applied ML — always testing what is newly possible.' },
    { title: 'Connecting people', body: 'Introducing founders, students and companies to the opportunities they need.' },
  ],

  // ────────────────────────────────────────────────────────────── SEO
  seo: {
    title: 'Diggaj Sharma — AI Engineer, Developer Advocate & Founder',
    description:
      'Forward Deployed Engineer at Snorkel AI. Building LLM products, developer communities and companies. Hackathon winner, mentor and judge based in Gurugram, India.',
  },
};

export type Profile = typeof profile;
