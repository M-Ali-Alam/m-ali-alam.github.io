export const siteConfig = {
  name: 'Muhammad Ali Alam',
  roleBadge: 'AI ENG',
  title: 'Muhammad Ali Alam — AI Engineer',
  description:
    'AI engineer based in Germany building ML and LLM automation systems that scale without compromising data control.',
  email: 'm.ali.alam.dev@gmail.com',
  bookCallHref:
    'mailto:m.ali.alam.dev@gmail.com?subject=Intro%20Call%20-%20Muhammad%20Ali%20Alam',
  cvHref: '/Muhammad_Ali_Alam_CV.pdf',
  githubUrl: 'https://github.com/M-Ali-Alam',
  linkedinUrl: 'https://www.linkedin.com/in/muhammad-ali-alam/',
  location: 'Siegen, Germany',
  languages: 'English (C1) · German (B1) · Urdu/Hindi (native)',
  portraitSrc: '/images/portrait.jpg',
};

export const navLinks = [
  { label: 'About', href: '/#about' },
  { label: 'What I do', href: '/#what-i-do' },
  { label: 'Research', href: '/#research' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
];

export const statusChips = [
  'Based in Germany',
  'Open to AI engineering roles',
  'Open to freelance projects',
];

export interface Pillar {
  icon: string;
  title: string;
  description: string;
  proof: string;
  href: string;
}

export const pillars: Pillar[] = [
  {
    icon: 'smart_toy',
    title: 'Automate',
    description:
      'LLM workflows and pipelines that turn raw data into reports and decisions — e.g. an audio-to-report pipeline with grounded, explainable LLM summaries.',
    proof: 'Applied in: DepressiVoice-LLM, ECHO',
    href: '#research',
  },
  {
    icon: 'speed',
    title: 'Scale',
    description:
      'Systems that run reliably and cost-efficiently: serverless (AWS Lambda), containers (Docker), HPC batch processing, and benchmarking before launch.',
    proof: 'Applied in: GenoBench, CreditBook',
    href: '#research',
  },
  {
    icon: 'verified_user',
    title: 'Protect',
    description:
      'Designed so your data stays under your control: self-hosted models, data minimisation, and leakage-tested evaluation.',
    proof: 'Applied in: ECHO, IEEE CoDIT 2026',
    href: '#research',
  },
];

export const methodologySteps = [
  { number: '01', title: 'Map the process' },
  { number: '02', title: 'Prototype' },
  { number: '03', title: 'Secure' },
  { number: '04', title: 'Deploy & monitor' },
];

export const skillGroups = [
  {
    title: 'AI & ML',
    items: ['Python', 'PyTorch', 'HuggingFace', 'LLMs', 'R'],
  },
  {
    title: 'Cloud & Scaling',
    items: ['AWS Lambda', 'Docker', 'SLURM/HPC', 'SQL'],
  },
  {
    title: 'Engineering',
    items: ['TypeScript', 'React', 'NestJS', 'Bash'],
  },
];

export const currentlyLearning =
  'Currently learning: Amazon Bedrock · AWS Certified Machine Learning Engineer – Associate';

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ResearchProject {
  title: string;
  detailsHref: string;
  status: string;
  statusTone: 'completed' | 'in-progress' | 'published';
  description: string;
  whyItMatters: string;
  tags: string[];
  links: ProjectLink[];
}

export const researchProjects: ResearchProject[] = [
  {
    title: 'DepressiVoice-LLM',
    detailsHref: '/projects/depressivoice-llm',
    status: 'Completed',
    statusTone: 'completed',
    description:
      'Multimodal depression detection from speech and text, with an LLM pipeline that writes clinical explanations grounded in what the model detected.',
    whyItMatters: 'Why it matters: trustworthy, explainable LLM output.',
    tags: ['WavLM', 'MentalRoBERTa', 'Cross-Modal Transformers', 'XAI'],
    links: [
      {
        label: 'Details',
        href: '/projects/depressivoice-llm',
      },
      {
        label: 'Paper',
        href: 'https://ieeexplore.ieee.org/abstract/document/11715641',
        external: true,
      },
      {
        label: 'GitHub',
        href: 'https://github.com/UmairTalib/DepressiVoice-LLM',
        external: true,
      },
    ],
  },
  {
    title: 'ECHO',
    detailsHref: '/projects/echo',
    status: 'In progress',
    statusTone: 'in-progress',
    description:
      'Audio-only depression detection: an automated pipeline from raw recordings to predictions, with subject-disjoint validation and a speaker-leakage probe.',
    whyItMatters: 'Why it matters: sensitive data handled without leakage.',
    tags: ['PyTorch', 'Emotion2Vec', 'WavLM', 'pyannote', 'SLURM'],
    links: [
      {
        label: 'Details',
        href: '/projects/echo',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/M-Ali-Alam/ECHO',
        external: true,
      },
    ],
  },
  {
    title: 'GenoBench',
    detailsHref: '/projects/genobench',
    status: 'Published on PyPI',
    statusTone: 'published',
    description:
      'Open-source tool that benchmarks AI models on accuracy, speed and GPU memory before deployment.',
    whyItMatters:
      'Why it matters: rigorous accuracy-vs-hardware analysis across Genomic Foundation Models.',
    tags: ['Python', 'PyTorch', 'HuggingFace'],
    links: [
      {
        label: 'Details',
        href: '/projects/genobench',
      },
      {
        label: 'PyPI',
        href: 'https://pypi.org/project/genobench/',
        external: true,
      },
      {
        label: 'GitHub',
        href: 'https://github.com/M-Ali-Alam/GenoBench',
        external: true,
      },
    ],
  },
];

export const publications = [
  {
    title:
      'Leakage-Resilient Diarization and Feature Extraction Framework for Robust Multimodal Mental Health Corpora',
    venue: 'IEEE CODIT 2026',
    href: 'https://ieeexplore.ieee.org/document/11630977',
  },
  {
    title:
      'The Glass Box Psychiatrist: Grounding LLM Clinical Narratives in Multimodal Transformer Attention Rollouts',
    venue: 'IEEE COINS 2026',
    href: 'https://ieeexplore.ieee.org/abstract/document/11715641',
  },
];

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  description?: string;
  tags?: string[];
  link?: { label: string; href: string };
  mutedPeriod?: boolean;
}

export const experienceItems: ExperienceItem[] = [
  {
    period: '06/2024 – 08/2025',
    company: 'AlamKitab',
    role: 'Founding Member & Full-Stack Developer',
    description:
      'Built a live education platform from scratch: online bookstore, admissions tracking for 100+ universities, print-on-demand documents, and free MDCAT test prep.',
    tags: ['MERN stack'],
    link: { label: 'Visit site', href: 'https://alamkitab.com' },
  },
  {
    period: '07/2022 – 06/2023',
    company: 'CreditBook',
    role: 'Full Stack Software Developer',
    description:
      'Financial ledger APIs and dashboards on serverless AWS Lambda, handling sensitive financial data; ran 5 A/B tests with MoEngage; Firebase integration.',
    tags: ['NestJS', 'React', 'TypeScript', 'AWS Lambda'],
  },
  {
    period: '08/2021 – 10/2021',
    company: 'Mindstorm Studios',
    role: 'Game Developer Intern',
    description:
      'Developed a 3D hyper-casual game "PackageCollector" using Unity3D during Summer GameJam 2021.',
    tags: ['Unity3D', 'C#'],
    mutedPeriod: true,
  },
  {
    period: '06/2021 – 08/2021',
    company: 'Engro Corp',
    role: 'IT Intern',
    description:
      'Implemented and tested IdeaHub, a video conferencing solution, across multiple regional offices, reducing IT-related issues in communication.',
    mutedPeriod: true,
  },
];

export const educationItems = [
  {
    degree: 'M.Sc. Computer Science',
    institution: 'University of Siegen (NLP & multimodal AI)',
  },
  {
    degree: 'B.Sc. Computer Science',
    institution: 'IBA Karachi',
  },
  {
    degree: 'ERASMUS+ Blended Intensive Programme',
    institution: 'Maribor, Slovenia & Vilnius, Lithuania',
  },
];
