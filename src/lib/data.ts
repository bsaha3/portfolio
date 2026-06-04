export const personalInfo = {
  name: "Biswajit Saha",
  title: "Senior Software Engineer",
  subtitle: "Digital Twin & Enterprise Platform Engineering",
  currentRole: "Senior Software Digital Twin Engineer",
  currentCompany: "General Motors",
  yearsExperience: "9+",
  location: "Austin, TX",
  email: "saha.biswajit.1992@gmail.com",
  phone: "512-287-0579",
  linkedin: "https://linkedin.com/in/biswajit-saha-ut/",
  github: "https://github.com/biswajit-saha-ut",
  resumeUrl: "/resume.pdf",
  profileImage: "/profile.png",
  siteUrl: "https://biswajitsaha.dev",
  typewriterPhrases: [
    "Digital Twin Engineer",
    "Full Stack Engineer",
    "Angular & React Expert",
    "Cloud-Native Architect",
    "Enterprise Platform Builder",
  ],
  summary:
    "Senior Software Engineer with 9+ years architecting enterprise-scale platforms — from cloud-native web applications and AI agent systems to digital twin engineering. I turn complex, multi-team initiatives into self-service products that ship faster, scale to thousands of users, and hold 99.9% uptime.",
};

export const metrics = [
  { value: 9, suffix: "+", label: "Years Experience" },
  { value: 4, suffix: "", label: "Enterprise Employers" },
  { value: 10, suffix: "K+", label: "Monthly Users Served" },
  { value: 99.9, suffix: "%", label: "Uptime Achieved" },
];

export interface ExecutivePillar {
  icon: string;
  title: string;
  description: string;
}

export const executivePillars: ExecutivePillar[] = [
  {
    icon: "layers",
    title: "Full-Stack Delivery",
    description:
      "End-to-end ownership across Angular/React frontends, Python & Node.js services, and PostgreSQL/Neo4j data layers.",
  },
  {
    icon: "cloud",
    title: "Cloud-Native Architecture",
    description:
      "Kubernetes-based platforms with autoscaling, rolling deployments, and full Prometheus/Grafana observability.",
  },
  {
    icon: "boxes",
    title: "Digital Twin Engineering",
    description:
      "Building large-scale digital twin and simulation platforms that model enterprise systems in real time.",
  },
  {
    icon: "brain",
    title: "AI Platform Engineering",
    description:
      "RAG pipelines, multi-agent orchestration, and self-service agent management deployed to production.",
  },
  {
    icon: "shield",
    title: "Enterprise Security",
    description:
      "SSO, OAuth/OIDC, RBAC, and Active Directory integration across regulated enterprise environments.",
  },
  {
    icon: "users",
    title: "Technical Leadership",
    description:
      "Driving architecture decisions, mentoring engineers, and aligning cross-functional teams around outcomes.",
  },
];

export interface ExperienceItem {
  company: string;
  location: string;
  role: string;
  period: string;
  type: "full-time" | "intern";
  current?: boolean;
  startDate?: string;
  projects: {
    name: string;
    status?: string;
    description: string;
    bullets: string[];
    achievements?: string[];
    tech?: string[];
  }[];
}

export const experience: ExperienceItem[] = [
  {
    company: "General Motors",
    location: "Austin, TX",
    role: "Senior Software Digital Twin Engineer",
    period: "Jun 2026 – Present",
    type: "full-time",
    current: true,
    startDate: "June 15, 2026",
    projects: [
      {
        name: "Enterprise Digital Twin Platform",
        status: "Current",
        description:
          "Engineering digital twin systems that model large-scale enterprise and vehicle platforms in real time — bridging physical systems with cloud-native simulation and analytics.",
        bullets: [
          "Building digital twin engineering capabilities for enterprise-scale simulation and monitoring",
          "Architecting cloud-native services and data pipelines for high-volume telemetry",
          "Designing large-scale distributed systems for real-time state synchronization",
          "Partnering across hardware, platform, and data teams to deliver unified enterprise platforms",
        ],
        achievements: ["Recently joined — impact metrics forthcoming"],
        tech: [
          "Digital Twin",
          "Cloud-Native",
          "Kubernetes",
          "Real-Time Systems",
          "Enterprise Platforms",
          "Distributed Systems",
        ],
      },
    ],
  },
  {
    company: "Dell Technologies",
    location: "Austin, TX",
    role: "Senior Software Engineer",
    period: "Jul 2021 – Jun 5, 2026",
    type: "full-time",
    projects: [
      {
        name: "Digital Human Management Console",
        status: "Flagship",
        description:
          "Architected a full-stack platform that automates the creation, deployment, and lifecycle management of AI-powered digital agents — replacing a manual, multi-team setup with a self-service experience that deploys agents in under one minute.",
        bullets: [
          "Built a guided self-service management console in Angular with validation, RBAC, and opinionated defaults",
          "Implemented enterprise SSO with OAuth/OIDC and Active Directory integration for secure access",
          "Designed backend control-plane services for agent lifecycle, authentication, authorization, and rate limiting",
          "Engineered asynchronous knowledge ingestion — parsing, semantic chunking, embedding, and retrieval-ready storage",
          "Implemented RAG pipelines ensuring responses are grounded in permission-filtered contextual data",
          "Built analytics dashboards for conversation history, usage, and system health",
          "Deployed on Kubernetes with horizontal autoscaling, load balancing, and rolling deployments",
          "Instrumented observability with Prometheus and Grafana for latency, error rates, and health",
        ],
        achievements: [
          "Agent provisioning: ~1 week → under 1 minute",
          "40% faster page load performance",
          "99.9% platform uptime post-deployment",
          "10,000+ concurrent interactions/month",
          "+70% internal adoption within 3 months",
          "60% faster complex query responses",
        ],
        tech: [
          "Angular",
          "React",
          "TypeScript",
          "Python FastAPI",
          "PostgreSQL",
          "Kubernetes",
          "OAuth/OIDC",
          "RBAC",
          "RAG",
          "Prometheus",
          "Grafana",
        ],
      },
      {
        name: "Graph Analytics for Repair Data (GARD)",
        status: "Previous",
        description:
          "Built a graph-based analytics platform for efficient repair-data exploration and business insight delivery.",
        bullets: [
          "Developed graph analytics using Neo4j and GraphQL for efficient querying and analysis",
          "Built React and Next.js dashboards delivering actionable insights to business teams",
          "Automated deployments using Docker and Kubernetes for scalability and resilience",
        ],
        tech: [
          "React",
          "Next.js",
          "TypeScript",
          "Neo4j",
          "GraphQL",
          "Docker",
          "Kubernetes",
        ],
      },
    ],
  },
  {
    company: "Dell Technologies",
    location: "Austin, TX",
    role: "Software Engineering Intern",
    period: "Jan 2021 – May 2021",
    type: "intern",
    projects: [
      {
        name: "GRAND Stack Application",
        description:
          "Built applications using the GRAND stack for dynamic graph-data exploration.",
        bullets: [
          "Designed and developed applications using GraphQL, React, Apollo, and Neo4j",
          "Optimized GraphQL queries, improving performance and responsiveness",
          "Collaborated within Agile teams using GitLab and JIRA workflows",
        ],
        tech: ["GraphQL", "React", "Apollo", "Neo4j", "Material-UI"],
      },
    ],
  },
  {
    company: "Lowe's",
    location: "Charlotte, NC",
    role: "Software Engineer",
    period: "Jul 2017 – Dec 2018",
    type: "full-time",
    projects: [
      {
        name: "E-Commerce Platform Modernization",
        description:
          "Modernized Lowes.com by migrating legacy monolithic systems to a modern microservices architecture.",
        bullets: [
          "Led migration of FerrisWheel & Iron Squirrel from WCS/JSP to Spring Boot, Node.js, Docker, and Kubernetes",
          "Designed CI/CD pipelines with Kubernetes and GitLab, cutting release cycles from 2 weeks to 3 days",
          "Integrated Redis caching, improving response times by 30%",
          "Migrated customer-facing experiences to React + Node.js, boosting page load speeds by 35%",
        ],
        achievements: [
          "40% reduction in deployment times",
          "30% faster response times with Redis",
          "35% faster page loads",
        ],
        tech: [
          "React",
          "Node.js",
          "Spring Boot",
          "Docker",
          "Kubernetes",
          "Redis",
          "GitLab CI/CD",
        ],
      },
    ],
  },
  {
    company: "Wipro Technologies",
    location: "Bangalore, India",
    role: "Software Engineer",
    period: "Nov 2015 – Jun 2017",
    type: "full-time",
    projects: [
      {
        name: "Enterprise Applications",
        description:
          "Developed enterprise MERN-stack applications supporting large concurrent user bases.",
        bullets: [
          "Built QUIZART, a MERN-stack quiz platform handling 10K+ concurrent users via microservices",
          "Delivered Invest-VISA, an HR portal that cut manual workflows by 50%",
          "Containerized applications with Docker, reducing environment setup time by 60%",
        ],
        achievements: [
          "10K+ concurrent users",
          "50% fewer manual workflows",
          "60% faster environment setup",
        ],
        tech: [
          "React",
          "Node.js",
          "MongoDB",
          "Express.js",
          "Spring Boot",
          "Docker",
        ],
      },
    ],
  },
];

export interface ProjectShowcase {
  title: string;
  company: string;
  problem: string;
  solution: string;
  architecture: string;
  metrics: { label: string; value: string }[];
  tech: string[];
  accent: string;
}

export const projects: ProjectShowcase[] = [
  {
    title: "Digital Human Management Console",
    company: "Dell Technologies",
    problem:
      "Provisioning AI digital agents was a manual, multi-team process that took roughly a week and didn't scale with demand.",
    solution:
      "A self-service Angular console with guided configuration, RBAC, and enterprise SSO that lets teams deploy production-ready agents in under a minute.",
    architecture:
      "Angular front end → FastAPI control plane → RAG + multi-agent orchestration → PostgreSQL & vector storage, all running on Kubernetes with Prometheus/Grafana observability.",
    metrics: [
      { label: "Provisioning Time", value: "1 wk → 1 min" },
      { label: "Platform Uptime", value: "99.9%" },
      { label: "Monthly Interactions", value: "10K+" },
      { label: "Adoption Growth", value: "+70%" },
    ],
    tech: [
      "Angular",
      "TypeScript",
      "Python FastAPI",
      "PostgreSQL",
      "Kubernetes",
      "OAuth/OIDC",
      "RAG",
      "Prometheus",
    ],
    accent: "blue",
  },
  {
    title: "Enterprise Analytics Platform (GARD)",
    company: "Dell Technologies",
    problem:
      "Repair and service data was siloed and slow to query, making it hard for business teams to surface actionable insight.",
    solution:
      "A graph-based analytics platform on Neo4j with GraphQL APIs and React/Next.js dashboards that delivers fast, relationship-aware insights.",
    architecture:
      "Neo4j graph database → GraphQL API layer → React/Next.js dashboards, containerized with Docker and orchestrated on Kubernetes for resilience.",
    metrics: [
      { label: "Query Model", value: "Graph-optimized" },
      { label: "Deployment", value: "Fully automated" },
    ],
    tech: [
      "React",
      "Next.js",
      "Neo4j",
      "GraphQL",
      "Docker",
      "Kubernetes",
      "TypeScript",
    ],
    accent: "cyan",
  },
  {
    title: "Lowe's E-Commerce Modernization",
    company: "Lowe's",
    problem:
      "Lowes.com ran on a legacy monolith (WCS/JSP) with two-week release cycles that throttled delivery velocity.",
    solution:
      "Led migration to a microservices architecture on Spring Boot and Node.js with Redis caching and a modern React front end.",
    architecture:
      "Spring Boot & Node.js microservices → Redis caching → React front end, deployed via Docker/Kubernetes with GitLab CI/CD pipelines.",
    metrics: [
      { label: "Deploy Time", value: "−40%" },
      { label: "Response Time", value: "−30%" },
      { label: "Page Speed", value: "+35%" },
      { label: "Release Cycle", value: "2 wks → 3 days" },
    ],
    tech: [
      "React",
      "Node.js",
      "Spring Boot",
      "Docker",
      "Kubernetes",
      "Redis",
      "CI/CD",
    ],
    accent: "indigo",
  },
];

export interface SkillGroup {
  category: string;
  icon: string;
  skills: string[];
}

export const skills: SkillGroup[] = [
  {
    category: "Frontend",
    icon: "monitor",
    skills: [
      "Angular",
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Material UI",
      "D3.js",
    ],
  },
  {
    category: "Backend & APIs",
    icon: "server",
    skills: [
      "Node.js",
      "Python",
      "Flask",
      "FastAPI",
      "Express.js",
      "Spring Boot",
      "REST",
      "GraphQL",
    ],
  },
  {
    category: "Databases",
    icon: "database",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "Neo4j",
      "Redis",
      "SQL",
      "Vector DBs",
    ],
  },
  {
    category: "Cloud & DevOps",
    icon: "cloud",
    skills: [
      "Kubernetes",
      "Docker",
      "AWS",
      "CI/CD",
      "GitLab",
      "Load Balancing",
      "Autoscaling",
    ],
  },
  {
    category: "Enterprise Systems",
    icon: "shield",
    skills: [
      "SSO",
      "OAuth",
      "OIDC",
      "RBAC",
      "Active Directory",
      "Istio",
    ],
  },
  {
    category: "AI & Observability",
    icon: "activity",
    skills: [
      "RAG Pipelines",
      "Multi-Agent Orchestration",
      "LLM Integration",
      "Prometheus",
      "Grafana",
      "ELK Stack",
    ],
  },
];

export interface LeadershipItem {
  icon: string;
  title: string;
  description: string;
}

export const leadership: LeadershipItem[] = [
  {
    icon: "compass",
    title: "Technical Leadership",
    description:
      "Set technical direction for platform initiatives — owning architecture from proof-of-concept through production rollout.",
  },
  {
    icon: "git-merge",
    title: "Cross-Functional Collaboration",
    description:
      "Aligned product, design, data, and infrastructure teams around shared outcomes and clear delivery milestones.",
  },
  {
    icon: "graduation-cap",
    title: "Mentoring",
    description:
      "Coached engineers on system design, code quality, and cloud-native best practices, raising team delivery velocity.",
  },
  {
    icon: "network",
    title: "Architecture Decisions",
    description:
      "Drove high-leverage decisions on service boundaries, data modeling, and scalability under real production load.",
  },
  {
    icon: "lightbulb",
    title: "Product Influence",
    description:
      "Translated ambiguous business goals into opinionated, self-service platforms that measurably grew adoption.",
  },
];

export const education = [
  {
    degree: "Master of Science (M.S.)",
    field: "Computer Science",
    institution: "The University of Texas at Austin",
    period: "2019 – 2021",
    logo: "ut",
  },
  {
    degree: "Bachelor of Technology (B.Tech.)",
    field: "Computer Science & Engineering",
    institution: "Biju Patnaik University of Technology",
    period: "2011 – 2015",
    logo: "bput",
  },
];

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  status?: "completed" | "in-progress";
}

export const certifications: Certification[] = [
  {
    name: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services",
    year: "2023",
    status: "completed",
  },
  {
    name: "Certified Kubernetes Administrator (CKA)",
    issuer: "The Linux Foundation",
    year: "2026",
    status: "in-progress",
  },
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2022",
    status: "completed",
  },
  {
    name: "React – The Complete Guide (Next.js & Redux)",
    issuer: "Udemy",
    year: "2025",
    status: "completed",
  },
];

export const resumeHighlights = [
  "9+ years across enterprise platforms, cloud-native systems, and digital twin engineering.",
  "Cut AI agent provisioning from ~1 week to under 1 minute on a self-service Angular console.",
  "Delivered platforms holding 99.9% uptime and serving 10,000+ monthly interactions.",
  "Deep expertise in Angular, React, Python, Kubernetes, and enterprise security (SSO/OAuth/RBAC).",
  "M.S. in Computer Science, UT Austin · AWS Certified Developer.",
];

export const navLinks = [
  { label: "Summary", href: "#summary" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Leadership", href: "#leadership" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];
