export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Gokul Vijayarangan',
  displayName: 'Gokul Vijayarangan',
  firstName: 'GOKUL',
  seriesTag: 'THE SERIES',
  originalLabel: 'A VIJAYARANGAN ORIGINAL',
  role: 'Python & GenAI Engineer',
  tagline: ['Python & GenAI Engineer', 'Agentic AI & RAG', 'Automation'],
  intro:
    'Software engineer with 3 years of experience at BNY, an MCA, and 70+ technical certifications — building GenAI, RAG, FastAPI, Elasticsearch, and UiPath RPA automation solutions for regulated banking operations.',
  location: 'Chennai, Tamil Nadu',
  email: 'gokul.vijayarangan2000@gmail.com',
  phone: '+91 63821 08378',
  links: {
    linkedin: 'https://www.linkedin.com/in/gokulvijayarangan',
    github: 'https://github.com/Gokulvijayarangan',
  },
  resumePdf: './assets/Gokul_Vijayarangan_Resume.pdf',
  portrait: {
    src: './assets/portrait-720.webp',
    srcSet: './assets/portrait-720.webp 720w',
    alt: 'Portrait of Gokul Vijayarangan',
  },
  interests: ['Agentic AI (LangGraph)', 'RAG & Semantic Search', 'Azure Cloud Security'],
};

export const education = [
  {
    school: 'Bishop Heber College',
    place: 'Trichy, India',
    degree: 'Master of Computer Applications (MCA)',
    period: '2021 – 2023',
    score: 'MCA',
  },
  {
    school: 'Bishop Heber College',
    place: 'Trichy, India',
    degree: 'Bachelor of Computer Applications (BCA)',
    period: '2018 – 2021',
    score: 'BCA',
  },
];

export const experience = [
  {
    company: 'BNY',
    role: 'Python Specialist & Automation Specialist',
    place: 'Chennai, India · Custody & Trade Support (Operations)',
    period: 'June 2025 – Present',
    points: [
      'Architected and deployed an AI-powered Wealth Services SME Agent using Azure OpenAI, LangChain, FastAPI, and Elasticsearch, owning ~40% of total project scope from design to deployment.',
      'Engineered RAG pipelines for PDF, Excel, and Word ingestion, covering chunking, embedding generation, indexing, and semantic search, exposed via a FastAPI service layer with citation-enabled summarization.',
      'Led CI/CD deployment of AI application releases via GitHub, GitLab, and Artifactory; coordinated multi-repo development and merge strategy across application code and knowledge-base components.',
      'Administered UiPath package dependencies, GitHub-integrated automation workflows, VBA legacy connections, and SharePoint document workflows while overseeing global securities settlement operations.',
    ],
  },
  {
    company: 'BNY',
    role: 'Intermediate Client Representation Analyst',
    place: 'Chennai, India · Custody Operations',
    period: 'June 2023 – May 2025',
    points: [
      'Built and deployed UiPath RPA bots (PASS Check eDocs, NAND), cutting manual processing effort by 91.3%.',
      'Processed 150+ high-value trades daily at 99%+ accuracy, consistently exceeding SLA targets across full trade lifecycle validation, settlement, and break resolution.',
      'Led quality reviews and documentation validation to maintain compliance standards while clearing operational backlogs with global cross-functional teams.',
      'Built SQL- and Power BI-driven dashboards for MIS reporting and SLA tracking.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'wealth-services-sme-agent',
    title: 'Wealth Services SME Agent',
    year: '2025 – 2026',
    genre: 'GenAI • RAG • FastAPI',
    logline: 'A GenAI knowledge assistant replacing manual document lookup with conversational, source-backed answers for banking operations.',
    stack: ['Python', 'FastAPI', 'LangChain', 'Azure OpenAI', 'Elasticsearch'],
    build: [
      'Architected and deployed a GenAI / RAG knowledge platform using Azure OpenAI, LangChain, FastAPI, and Elasticsearch — owning ~40% of total project scope from design to CI/CD production release.',
      'Engineered end-to-end ingestion pipelines for PDF, Word, and Excel documents (chunking, embedding generation, indexing, and Elasticsearch semantic search) with citation-enabled summarization for policy, process, and compliance queries.',
    ],
    features: [
      'RAG retrieval over PDF, Word & Excel documents via Elasticsearch semantic search',
      'Azure OpenAI contextual answers & source-backed citations',
      'FastAPI service layer for query orchestration & internal tool integration',
      'CI/CD release pipelines via GitHub, GitLab & Artifactory',
      'Multi-repo coordination across app code & knowledge-base components',
    ],
    metrics: [
      { value: '~40%', label: 'total project scope owned' },
      { value: '3', label: 'document formats ingested' },
      { value: '100%', label: 'source-backed citations' },
      { value: 'CI/CD', label: 'GitHub · GitLab · Artifactory' },
    ],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
    id: 'pass-check-nand-bots',
    title: 'PASS Check eDocs & NAND Bots',
    year: '2024 – 2025',
    genre: 'RPA • UiPath • Python',
    logline: 'Enterprise UiPath RPA bots automating trade-document and client-document validation with full audit trails.',
    stack: ['UiPath', 'Python', 'UiPath Orchestrator', 'VBA', 'SharePoint'],
    build: [
      'Built and deployed PASS Check eDocs and NAND automation bots in UiPath and Python, automating high-volume trade and client document validation with rule-based workflows, exception handling, and full audit trails.',
      'Deployed via UiPath Orchestrator with scheduled runs and centralized monitoring, cutting manual processing effort by 91.3% and reducing batch processing errors.',
    ],
    features: [
      'Rule-based trade & client document validation',
      'Exception handling with complete compliance audit trail',
      'UiPath Orchestrator scheduled execution & centralized monitoring',
      'Legacy system integration via VBA & automated SharePoint workflows',
    ],
    metrics: [
      { value: '91.3%', label: 'less manual effort' },
      { value: '150+', label: 'daily trades supported' },
      { value: '99%+', label: 'SLA accuracy rate' },
      { value: '24/7', label: 'Orchestrator monitoring' },
    ],
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
    id: 'trade-mis-sla-analytics',
    title: 'Trade MIS & SLA Analytics',
    year: '2023 – 2025',
    genre: 'Data • SQL • Power BI',
    logline: 'SQL and Power BI reporting pipelines monitoring global securities settlement cycles, SLA compliance, and operational breaks.',
    stack: ['SQL', 'Power BI', 'Alteryx', 'Excel VBA', 'Power Query'],
    build: [
      'Built SQL- and Power BI-driven MIS dashboards tracking daily trade lifecycle health, settlement breaks, and SLA compliance across global custodians and private banking clients.',
      'Automated recurring SharePoint reporting forms and secure file transfers using Python, VS Code, and WinSCP in a regulated, SLA-driven banking environment.',
    ],
    features: [
      'SQL & Power BI executive MIS dashboards',
      'Real-time SLA tracking & operational break visibility',
      'Automated SharePoint reporting & secure Python/WinSCP transfers',
      'End-to-end global securities settlement support',
    ],
    metrics: [
      { value: '150+', label: 'high-value trades daily' },
      { value: '99%+', label: 'processing accuracy' },
      { value: '3 yrs', label: 'BNY banking operations' },
      { value: 'Global', label: 'cross-functional teams' },
    ],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'tenants',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'rpa-impact',
    title: '91.3% Effort Cut',
    org: 'BNY · UiPath RPA',
    detail: 'Built and deployed PASS Check eDocs and NAND automation bots, eliminating 91.3% of manual document processing effort.',
    laurel: 'Automation Impact',
  },
  {
    id: 'sme-agent',
    title: '~40% Scope Owned',
    org: 'Wealth Services SME Agent',
    detail: 'Architected and shipped an enterprise GenAI / RAG platform on Azure OpenAI, LangChain, FastAPI, and Elasticsearch.',
    laurel: 'GenAI Architecture',
  },
  {
    id: 'trade-accuracy',
    title: '150+ Trades Daily',
    org: 'BNY · 99%+ Accuracy',
    detail: 'Owned full trade lifecycle validation, settlement, and break resolution while consistently exceeding strict global SLAs.',
    laurel: 'Operational Excellence',
  },
  {
    id: 'certifications-70',
    title: '70+ Certifications',
    org: 'RPA • AI • Cloud • Data',
    detail: 'UiPath RPA Engineering Certificate plus 70+ credentials across generative AI, Azure security, Python, and data analytics.',
    laurel: 'Continuous Learning',
  },
  {
    id: 'mca-graduate',
    title: 'MCA & BCA',
    org: 'Bishop Heber College',
    detail: 'Completed Master and Bachelor of Computer Applications in Trichy, building a strong software engineering foundation.',
    laurel: 'Computer Applications',
  },
];

export type Certification = { issuer: string; name: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'UiPath', name: 'UiPath RPA Engineering Certificate' },
  { issuer: 'LinkedIn Learning', name: 'Agentic Automation: UiPath Agent Builder Quick Start' },
  { issuer: 'LinkedIn Learning', name: 'Cert Prep: Azure Developer Associate (AZ-204) – Implement Azure Security' },
  { issuer: 'LinkedIn Learning', name: 'Advanced Python' },
  { issuer: 'LinkedIn Learning', name: 'Introduction to Prompt Engineering for Generative AI' },
  { issuer: 'LinkedIn Learning', name: 'Test Automation with Python (Selenium)' },
  { issuer: '70+ Credentials', name: 'Additional Certifications across RPA, AI, Cybersecurity, Cloud & Data Analytics' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming & APIs',
    subtitle: 'Python is the primary language',
    skills: [
      { name: 'Python', mono: 'Py', note: 'Primary' },
      { name: 'SQL', mono: 'Sq' },
      { name: 'FastAPI', mono: 'Fa' },
      { name: 'Pydantic', mono: 'Pd' },
      { name: 'REST APIs', mono: 'Ap' },
      { name: 'Git', mono: 'Gt' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'HTML / CSS', mono: 'Wb' },
      { name: '.NET', mono: 'Dn' },
    ],
  },
  {
    id: 'genai',
    title: 'GenAI & AI Frameworks',
    subtitle: 'Production LLM & agentic systems',
    skills: [
      { name: 'LangChain', mono: 'Lc' },
      { name: 'LangGraph', mono: 'Lg' },
      { name: 'RAG', mono: 'Rg' },
      { name: 'Agentic Automation', mono: 'Ag' },
      { name: 'Azure OpenAI', mono: 'Ao' },
      { name: 'Embeddings', mono: 'Em' },
      { name: 'Prompt Engineering', mono: 'Pe' },
      { name: 'Document Chunking', mono: 'Dc' },
    ],
  },
  {
    id: 'data',
    title: 'Data & ETL',
    subtitle: 'Ingestion, validation & semantic search',
    skills: [
      { name: 'ETL Pipelines', mono: 'Et' },
      { name: 'Elasticsearch', mono: 'Es' },
      { name: 'Semantic Search', mono: 'Ss' },
      { name: 'Vector Databases', mono: 'Vd' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Testing',
    subtitle: 'CI/CD releases & automated QA',
    skills: [
      { name: 'CI/CD Pipelines', mono: 'Ci' },
      { name: 'GitHub', mono: 'Gh' },
      { name: 'GitLab', mono: 'Gl' },
      { name: 'Artifactory', mono: 'Af' },
      { name: 'Selenium (Python)', mono: 'Se' },
      { name: 'UiPath Orchestrator', mono: 'Uo' },
    ],
  },
  {
    id: 'automation',
    title: 'Automation & Cloud',
    subtitle: 'Enterprise bots & Azure AI',
    skills: [
      { name: 'Azure', mono: 'Az' },
      { name: 'UiPath Studio', mono: 'Ui' },
      { name: 'UiPath Agent Builder', mono: 'Ab' },
      { name: 'VBA Automation', mono: 'Vb' },
      { name: 'SharePoint Workflows', mono: 'Sp' },
    ],
  },
  {
    id: 'analytics',
    title: 'Analytics & BI',
    subtitle: 'MIS reporting & SLA dashboards',
    skills: [
      { name: 'Power BI', mono: 'Bi' },
      { name: 'Tableau', mono: 'Tb' },
      { name: 'Alteryx', mono: 'Ax' },
      { name: 'Excel (Macros/VBA)', mono: 'Ex' },
      { name: 'Power Query', mono: 'Pq' },
    ],
  },
  {
    id: 'domain',
    title: 'Banking Domain',
    subtitle: 'Regulated, SLA-driven operations',
    skills: [
      { name: 'Securities Settlement', mono: 'St' },
      { name: 'Trade Lifecycle', mono: 'Tl' },
      { name: 'Reconciliation', mono: 'Rc' },
      { name: 'Compliance', mono: 'Cm' },
      { name: 'Stakeholder Mgmt', mono: 'Sm' },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  Python: ['Wealth Services SME Agent', 'PASS Check eDocs & NAND Bots', 'Advanced Python Certified'],
  FastAPI: ['Wealth Services SME Agent — query orchestration service layer'],
  LangChain: ['Wealth Services SME Agent — RAG pipeline'],
  'Azure OpenAI': ['Wealth Services SME Agent — contextual answers & citations'],
  Elasticsearch: ['Wealth Services SME Agent — semantic search & indexing'],
  RAG: ['PDF, Word & Excel chunking, embedding & retrieval at BNY'],
  SQL: ['MIS reporting & SLA tracking dashboards at BNY'],
  'Power BI': ['MIS reporting & SLA dashboards at BNY'],
  'UiPath Studio': ['UiPath RPA Engineering Certificate', '91.3% manual effort reduction'],
  'UiPath Orchestrator': ['Scheduled bot runs & centralized monitoring for PASS Check & NAND'],
  'UiPath Agent Builder': ['Agentic Automation: UiPath Agent Builder Quick Start'],
  'CI/CD Pipelines': ['GitHub, GitLab & Artifactory AI release deployments at BNY'],
  'Selenium (Python)': ['Test Automation with Python (Selenium)'],
  'Prompt Engineering': ['Introduction to Prompt Engineering for Generative AI'],
  Azure: ['AZ-204 Implement Azure Security', 'Azure OpenAI production deployment'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: '2018 – 2021',
    synopsis: 'Bachelor of Computer Applications (BCA) at Bishop Heber College, Trichy — core programming, databases, and software fundamentals.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'First Principles',
        description: 'Completed Bachelor of Computer Applications (BCA) at Bishop Heber College, Trichy, India.',
        tags: ['BCA', 'Computer Science', 'Trichy'],
        runtime: '2018 – 2021',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Mastering the Craft',
    period: '2021 – 2023',
    synopsis: 'Master of Computer Applications (MCA) at Bishop Heber College, Trichy — advanced engineering, databases, and enterprise software design.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Postgraduate',
        description: 'Earned Master of Computer Applications (MCA) from Bishop Heber College, Trichy, India.',
        tags: ['MCA', 'Software Engineering', 'Databases'],
        runtime: '2021 – 2023',
        palette: violet,
      },
    ],
  },
  {
    number: 3,
    title: 'Enter: BNY & RPA',
    period: '2023 – 2025',
    synopsis: 'Two years as Intermediate Client Representation Analyst at BNY — mastering global securities settlement and launching enterprise UiPath RPA bots.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The 91.3% Breakthrough',
        description: 'Built and deployed PASS Check eDocs and NAND UiPath RPA bots, cutting manual processing effort by 91.3%.',
        tags: ['UiPath', 'Python', '91.3% Impact'],
        runtime: 'Jun 2023 – May 2025',
        palette: crimson,
      },
      {
        code: 'S03 E02',
        title: '150+ Trades a Day',
        description: 'Processed 150+ high-value trades daily at 99%+ accuracy across validation, settlement, and global break resolution.',
        tags: ['Securities Settlement', '99%+ Accuracy', 'SLAs'],
        runtime: 'BNY Custody',
        palette: ocean,
      },
      {
        code: 'S03 E03',
        title: 'Data Visibility',
        description: 'Built SQL- and Power BI-driven MIS dashboards for SLA tracking, compliance reviews, and global team backlog clearance.',
        tags: ['SQL', 'Power BI', 'MIS Reporting'],
        runtime: 'BNY Operations',
        palette: jade,
      },
    ],
  },
  {
    number: 4,
    title: 'The GenAI Architect',
    period: '2025 – Present',
    synopsis: 'Python Specialist & Automation Specialist at BNY — architecting enterprise RAG platforms, FastAPI services, and CI/CD AI pipelines.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'Wealth Services SME Agent',
        description: 'Architected and deployed an AI-powered RAG knowledge assistant using Azure OpenAI, LangChain, FastAPI, and Elasticsearch — owning ~40% of total scope.',
        tags: ['Azure OpenAI', 'LangChain', 'FastAPI', 'Elasticsearch'],
        runtime: 'Jun 2025 – Present',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'Ingestion & Citations',
        description: 'Engineered PDF, Word, and Excel ingestion pipelines (chunking, embeddings, semantic search) with source-backed, citation-enabled summarization.',
        tags: ['RAG', 'Embeddings', 'Semantic Search'],
        runtime: 'BNY GenAI',
        palette: amber,
      },
      {
        code: 'S04 E03',
        title: 'Ship to Production',
        description: 'Led CI/CD AI releases via GitHub, GitLab, and Artifactory while administering UiPath, VBA legacy integrations, and SharePoint workflows.',
        tags: ['CI/CD', 'GitHub', 'GitLab', 'Artifactory'],
        runtime: 'Production',
        palette: ocean,
      },
    ],
  },
  {
    number: 5,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'Scaling agentic AI workflows, multi-step LangGraph orchestration, and secure Azure cloud architectures.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The Agentic Frontier',
        description: 'Expanding into LangGraph agentic systems, UiPath Agent Builder, and Azure Developer Security (AZ-204).',
        tags: ['LangGraph', 'Agentic AI', 'Azure Security'],
        runtime: 'In production',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Primary language', title: 'Python', detail: 'GenAI, FastAPI, ETL & Automation', palette: amber },
  { label: 'Flagship GenAI', title: 'SME Agent', detail: '~40% scope owned • Azure OpenAI & RAG', palette: crimson },
  { label: 'Automation impact', title: '91.3% Faster', detail: 'PASS Check eDocs & NAND UiPath bots', palette: ocean },
  { label: 'Daily throughput', title: '150+ Trades', detail: '99%+ accuracy in global custody at BNY', palette: jade },
  { label: 'Search & retrieval', title: 'Elasticsearch', detail: 'Semantic search over PDF, Word & Excel', palette: violet },
  { label: 'API backbone', title: 'FastAPI', detail: 'Query orchestration & tool integration', palette: crimson },
  { label: 'Release engineering', title: 'CI/CD', detail: 'GitHub · GitLab · Artifactory pipelines', palette: ocean },
  { label: 'RPA credential', title: 'UiPath RPA', detail: 'RPA Engineering Certificate & Orchestrator', palette: amber },
  { label: 'Credentials', title: '70+ Certs', detail: 'RPA, GenAI, Cloud Security & Analytics', palette: jade },
  { label: 'Next frontier', title: 'Agentic AI', detail: 'LangGraph & UiPath Agent Builder', palette: violet },
];

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Experience',
    title: '3 Years at BNY',
    lines: ['Python & Automation Specialist · Custody & Trade Support', 'Chennai, India · June 2023 – Present'],
    chips: ['GenAI', 'RAG', 'UiPath RPA'],
  },
  {
    kicker: 'Flagship Original',
    title: 'Wealth Services SME Agent',
    lines: ['Azure OpenAI · LangChain · FastAPI · Elasticsearch', 'Owned ~40% of total project scope from design to CI/CD deployment'],
    chips: ['Python', 'FastAPI', 'LangChain', 'Azure OpenAI', 'Elasticsearch'],
  },
  {
    kicker: 'Automation Impact',
    title: '91.3% Effort Cut',
    lines: ['Built PASS Check eDocs & NAND UiPath RPA bots', 'Orchestrator scheduled runs, exception handling & full audit trail'],
  },
  {
    kicker: 'Banking Scale',
    title: '150+ Trades Daily',
    lines: ['99%+ processing accuracy across global securities settlement', 'SQL & Power BI MIS dashboards for real-time SLA tracking'],
  },
  {
    kicker: 'Education',
    title: 'MCA & BCA',
    lines: ['Master of Computer Applications (2021–2023)', 'Bachelor of Computer Applications (2018–2021)', 'Bishop Heber College, Trichy, India'],
  },
  {
    kicker: 'Certified',
    title: '70+ Certifications',
    lines: ['UiPath RPA Engineering · Agentic Automation · Azure Security (AZ-204)', 'Advanced Python · Prompt Engineering · Selenium Test Automation'],
  },
  {
    kicker: 'Current mission',
    title: 'Building Agentic AI',
    lines: ['LangGraph · RAG Pipelines · FastAPI · Enterprise Automation'],
  },
];

export type ProfileId = 'gokul' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'gokul',
    name: 'Gokul',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • BNY & MCA', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • GenAI & RPA`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • 70+ Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
