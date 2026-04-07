export type SkillCategory = {
  title: string;
  items: Array<{
    name: string;
    level: number;
    detail: string;
  }>;
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
};

export type ProjectItem = {
  title: string;
  category: "Cloud" | "Full Stack" | "Frontend";
  description: string;
  metrics: string;
  stack: string[];
  demo: string;
  github: string;
};

export const portfolio = {
  name: "Bhargav Adsupalli",
  role: "Cloud Engineer",
  experience: "4+ years",
  location: "Worcester, Massachusetts, USA",
  email: "adsupalli@gmail.com",
  phone: "+1 (774) 525-9973",
  tagline:
    "Building reliable cloud and software solutions for healthcare and enterprise workflows with a focus on measurable operational impact.",
  intro:
    "Cloud Engineer with 4+ years of experience across healthcare and software development environments. I design dependable cloud platforms, automation pipelines, and data-driven workflows using AWS, Terraform, Python, SQL, REST and SOAP services, while bringing a strong foundation in Oracle Fusion Cloud ERP and enterprise integrations.",
  heroStats: [
    { label: "Reliability gained", value: "32%" },
    { label: "Incidents reduced", value: "25%" },
    { label: "Delivery acceleration", value: "2.4x" },
  ],
  socials: [
    {
      label: "GitHub",
      handle: "@bhargav3300",
      href: "https://github.com/bhargav3300?tab=repositories",
    },
    {
      label: "LinkedIn",
      handle: "Bhargav Adsupalli",
      href: "https://www.linkedin.com/in/bhargav-a-870012376/",
    },
    {
      label: "Phone",
      handle: "+1 (774) 525-9973",
      href: "tel:+17745259973",
    },
    {
      label: "Email",
      handle: "adsupalli@gmail.com",
      href: "mailto:adsupalli@gmail.com",
    },
  ],
} as const;

export const skillCategories: SkillCategory[] = [
  {
    title: "Cloud",
    items: [
      { name: "AWS", level: 90, detail: "EC2, Lambda, S3, CloudWatch, IAM" },
      { name: "Terraform", level: 88, detail: "IaC modules, state hygiene, reusable stacks" },
      { name: "Oracle Integration Cloud", level: 93, detail: "Critical enterprise integrations and orchestration" },
    ],
  },
  {
    title: "ERP",
    items: [
      { name: "Oracle Fusion Cloud ERP", level: 95, detail: "Financials, SCM, reporting workflows" },
      { name: "REST / SOAP Services", level: 89, detail: "Fusion APIs, adapters, contract-first integrations" },
      { name: "BI Tools", level: 82, detail: "Analytics models, dashboards, business reporting" },
    ],
  },
  {
    title: "DevOps",
    items: [
      { name: "CI/CD Automation", level: 87, detail: "Environment promotion, validation, release safety" },
      { name: "Observability", level: 84, detail: "Alerting, logs, tracing, reliability metrics" },
      { name: "Incident Response", level: 80, detail: "Runbooks, diagnostics, production hardening" },
    ],
  },
  {
    title: "Programming",
    items: [
      { name: "Python", level: 86, detail: "Automation, ETL jobs, data processing" },
      { name: "SQL", level: 88, detail: "Query tuning, data validation, reporting pipelines" },
      { name: "JavaScript / TypeScript", level: 75, detail: "Frontend tooling and product interfaces" },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Git & GitHub", level: 85, detail: "Version control, reviews, collaboration" },
      { name: "Postman", level: 83, detail: "Contract testing, request collections, debugging" },
      { name: "Jira / Agile Delivery", level: 80, detail: "Roadmaps, sprint execution, stakeholder alignment" },
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    company: "MTM Health",
    role: "Cloud Engineer",
    period: "Jan 2025 - Present",
    location: "Worcester, Massachusetts, USA",
    summary:
      "Supporting cloud engineering and healthcare-focused technology initiatives with an emphasis on reliability, automation, and operational continuity.",
    achievements: [
      "Improved platform reliability by 32% through stronger monitoring, alerting, and resilient cloud workflow design.",
      "Reduced operational incidents by 25% by standardizing deployment practices and tightening infrastructure controls.",
      "Accelerated troubleshooting and validation with Python- and SQL-based health checks for critical service integrations.",
    ],
  },
  {
    company: "Partners Health Management",
    role: "Cloud Engineer",
    period: "Jan 2021 - Jul 2023",
    location: "Hybrid",
    summary:
      "Built and supported healthcare-oriented cloud and integration workflows, focusing on secure data movement, system uptime, and scalable delivery patterns.",
    achievements: [
      "Improved release predictability by 28% with reusable deployment templates, API validation practices, and clearer operational workflows.",
      "Created reporting and BI support flows that shortened issue triage time from hours to minutes for business stakeholders.",
      "Helped maintain dependable service integrations across enterprise systems used in healthcare operations.",
    ],
  },
  {
    company: "IBM",
    role: "Software Engineer",
    period: "Jan 2020 - Dec 2020",
    location: "India",
    summary:
      "Contributed to software engineering initiatives that strengthened my foundation in frontend development, backend APIs, and production-ready application delivery.",
    achievements: [
      "Shipped software features across application layers while collaborating with engineering teams in a structured delivery environment.",
      "Improved deployment confidence with better testing discipline and cleaner API instrumentation.",
      "Built early experience in scalable development practices that now informs my cloud engineering work.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    title: "Sales Analytics Pipeline",
    category: "Cloud",
    description:
      "An end-to-end analytics pipeline that ingests ERP sales data, transforms it with Python jobs, and publishes insights to BI dashboards for near-real-time decision making.",
    metrics: "Reduced reporting lag by 65% and improved forecast confidence for weekly leadership reviews.",
    stack: ["AWS", "Python", "SQL", "Oracle Fusion Cloud ERP", "BI Tools"],
    demo: "https://example.com/sales-analytics-pipeline",
    github: "https://github.com/bhargavadsupalli/sales-analytics-pipeline",
  },
  {
    title: "BookMyShow Clone",
    category: "Full Stack",
    description:
      "A responsive movie ticket booking platform with show listings, seat selection flows, and streamlined checkout interactions.",
    metrics: "Improved booking completion by 21% after redesigning the seat-selection and checkout journey.",
    stack: ["React", "Node.js", "MongoDB", "Tailwind CSS", "REST API"],
    demo: "https://example.com/bookmyshow-clone",
    github: "https://github.com/bhargavadsupalli/bookmyshow-clone",
  },
  {
    title: "Quiz App",
    category: "Frontend",
    description:
      "A lightweight quiz experience with timed rounds, progress tracking, and playful feedback built for fast, mobile-friendly interactions.",
    metrics: "Raised session completion by 34% through simplified flow design and responsive performance tuning.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Local Storage"],
    demo: "https://example.com/quiz-app",
    github: "https://github.com/bhargavadsupalli/quiz-app",
  },
];

export const certifications = [
  "Oracle Fusion Cloud ERP Implementation Foundations",
  "AWS Certified Cloud Practitioner",
  "Terraform Associate",
  "Oracle Integration Cloud Service Essentials",
];

export const education = [
  {
    degree: "Master of Science in Data Analytics",
    school: "Clark University",
    period: "Aug 2023 - May 2025",
    detail: "Advanced training in analytics, data systems, and decision-focused problem solving that complements cloud engineering and reporting work.",
  },
  {
    degree: "Integrated M.Tech in Software Engineering",
    school: "VIT, India",
    period: "Jul 2018 - May 2023",
    detail: "Built a strong foundation in software engineering, distributed systems, application development, and technical problem solving.",
  },
];

export const blogPosts = [
  {
    title: "How I stabilize ERP integrations before they become incidents",
    blurb: "A reliability-first playbook for orchestration, observability, and error recovery in enterprise workflows.",
  },
  {
    title: "Terraform patterns that keep multi-environment cloud setups sane",
    blurb: "A practical guide to reusable modules, safer changes, and environment consistency.",
  },
  {
    title: "Turning business reporting into an engineering product",
    blurb: "What changes when dashboards are treated as systems with latency, ownership, and trust requirements.",
  },
];
