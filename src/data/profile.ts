export interface ExperienceItem {
  company: string;
  role: string;
  dates: string;
}

export interface ProjectItem {
  code: string;
  title: string;
  repoUrl: string;
  description: string;
  meta: string;
}

export interface CertificationItem {
  title: string;
  meta: string;
  featured?: boolean;
}

export interface AwardItem {
  title: string;
  detail: string;
  meta: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  dates: string;
}

export interface StackItem {
  category: string;
  items: string;
}

export const PROFILE = {
  name: 'Marcos Diego Dedeu',
  shortName: 'Marcos Dedeu',
  headline: 'Forward Deployed AI Engineer | Backend Software Engineer',
  location: 'Buenos Aires, Argentina',
  locationLabel: 'Remote | US-East Overlap',
  email: 'dedeumarcos@gmail.com',
  url: 'https://marcosdedeu.com.ar',
  linkedin: 'https://www.linkedin.com/in/marcosdedeu',
  github: 'https://github.com/mdedeu',
  substack: 'https://marcosdedeu.substack.com',
  summary:
    'Forward Deployed AI & Backend Engineer at Google Cloud (M.S. in Computer Engineering, ITBA) building production backend systems, enterprise AI agent platforms, LLM evaluation pipelines, and cloud infrastructure across GCP and AWS.',
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Google',
    role: 'Application Modernization Engineer (Forward Deployed AI)',
    dates: 'Dec 2024 - Present',
  },
  {
    company: 'The Network',
    role: 'Backend Engineer (early-stage startup)',
    dates: 'Sep 2022 - Dec 2024',
  },
  {
    company: 'Servicios Computables',
    role: 'Full Stack Engineer',
    dates: 'Oct 2020 - Feb 2022',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    code: '02.1',
    title: 'PURE-OS',
    repoUrl: 'https://github.com/mdedeu/PURE-OS',
    description: 'x64 operating system kernel and loadable modules in C and Assembly (QEMU).',
    meta: 'C / x64',
  },
  {
    code: '02.2',
    title: 'socks5-proxy',
    repoUrl: 'https://github.com/mdedeu/socks5-proxy',
    description: 'Concurrent RFC 1928 SOCKS5 proxy server and client in C.',
    meta: 'C / Sockets',
  },
  {
    code: '02.3',
    title: 'TP-TLA',
    repoUrl: 'https://github.com/mdedeu/TP-TLA',
    description: 'Custom language compiler built in C, Flex, and Bison.',
    meta: 'C / Compiler',
  },
  {
    code: '02.4',
    title: 'cloud-booktable',
    repoUrl: 'https://github.com/mdedeu/cloud-booktable',
    description: 'Cloud restaurant reservation backend and Terraform infrastructure.',
    meta: 'TS / Terraform',
  },
  {
    code: '02.5',
    title: 'paw-2022a-01',
    repoUrl: 'https://github.com/mdedeu/paw-2022a-01',
    description: 'P2P cryptocurrency marketplace in Java, React, and PostgreSQL.',
    meta: 'Java / React',
  },
  {
    code: '02.6',
    title: 'entrenapp',
    repoUrl: 'https://github.com/mdedeu/entrenapp',
    description: 'Cross-platform workout tracking web and mobile application.',
    meta: 'Vue / Mobile',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Google Cloud Professional Agentic Architect',
    meta: 'Google Cloud',
  },
  {
    title: 'Google Cloud Professional Machine Learning Engineer',
    meta: 'Google Cloud',
  },
  {
    title: 'Google Cloud Professional Cloud Security Engineer',
    meta: 'Google Cloud',
  },
  {
    title: 'Google Cloud Professional Cloud Architect',
    meta: 'Google Cloud',
  },
];

export const AWARDS: AwardItem[] = [
  {
    title: 'Google Global Hackathon',
    detail: 'Global Winner (1,400+ projects)',
    meta: '2026',
  },
  {
    title: "Google Cloud Next '26",
    detail: 'Speaker',
    meta: '2026',
  },
  {
    title: 'Dev&Think Hackathon',
    detail: 'Winner',
    meta: 'Award',
  },
  {
    title: 'ITBA IEEE Computer Society',
    detail: 'Student Director',
    meta: '2022 - 2023',
  },
];

export const STACK: StackItem[] = [
  {
    category: 'AI & Agents',
    items: 'Vertex AI, Gemini, Google ADK, OpenAI, AWS Bedrock, LangGraph, LiteLLM, MCP, Model Armor, LLM Evals, RAG',
  },
  {
    category: 'Languages & Backend',
    items: 'Python, FastAPI, TypeScript, Node.js, Java, C, SQL',
  },
  {
    category: 'Cloud & Data',
    items: 'GCP (Cloud Run, BigQuery, Cloud SQL, Cloud DLP, Apigee), AWS (ECS, API Gateway, SNS, SQS), Terraform, Docker, MongoDB, Neo4j, PostgreSQL, Redis, MySQL',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Instituto Tecnologico de Buenos Aires (ITBA)',
    degree: 'Master in Computer Engineering',
    dates: 'Feb 2023 - Jun 2025',
  },
  {
    institution: 'Instituto Tecnologico de Buenos Aires (ITBA)',
    degree: 'B.S. in Computer Science',
    dates: 'Aug 2018 - Feb 2023',
  },
];
