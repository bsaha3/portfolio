export const personalInfo = {
  name: "Biswajit Saha",
  title: "Senior Full Stack Engineer",
  subtitle: "AI & Platform Architecture",
  location: "Austin, TX",
  email: "saha.biswajit.1992@gmail.com",
  phone: "512-287-0579",
  linkedin: "https://linkedin.com/in/biswajit-saha-ut/",
  github: "https://github.com/biswajit-saha",
  resumeUrl: "/resume.pdf",
  profileImage: "/profile.png",
  typewriterPhrases: [
    "Full Stack Engineer",
    "AI Platform Architect",
    "Cloud-Native Builder",
    "Systems Thinker",
  ],
  summary:
    "I build the platforms that make AI accessible. With 8+ years of experience spanning enterprise web platforms and cutting-edge AI systems, I specialize in turning complex ideas into scalable, production-grade products — from intuitive React interfaces to robust Python backends, Kubernetes deployments, and RAG-powered intelligent agents.",
};

export const metrics = [
  { value: 8, suffix: "+", label: "Years Experience" },
  { value: 3, suffix: "", label: "Companies" },
  { value: 10, suffix: "K+", label: "Monthly Users Served" },
  { value: 99.9, suffix: "%", label: "Uptime Achieved" },
];

export interface ExperienceItem {
  company: string;
  location: string;
  role: string;
  period: string;
  type: "full-time" | "intern";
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
    company: "Dell Technologies",
    location: "Austin, TX",
    role: "Senior Software Engineer",
    period: "Jul 2021 – Present",
    type: "full-time",
    projects: [
      {
        name: "Digital Human & AI Agent Management Platform",
        status: "Current",
        description:
          "Architecting a full-stack platform that automates creation, deployment, and lifecycle management of AI-powered digital agents — transforming a manual, multi-team setup process into a self-service experience that deploys agents in under one minute.",
        bullets: [
          "Designed a guided self-service platform enabling users to configure, deploy, and manage AI agents with validation and opinionated defaults",
          "Built scalable React dashboards for agent management, conversation history, analytics, and role-based access control",
          "Implemented backend services as the control plane for agent lifecycle management, authentication, authorization, and rate limiting",
          "Built asynchronous knowledge ingestion pipelines — parsing, semantic chunking, embedding, and retrieval-ready storage",
          "Implemented RAG pipelines ensuring responses are grounded in permission-filtered contextual data",
          "Integrated multi-agent orchestration workflows coordinating retrieval, reasoning, validation, and response formatting",
          "Deployed on Kubernetes with independent horizontal scaling, load balancing, and rolling deployments",
          "Implemented observability using Prometheus and Grafana for latency, error rates, and system health monitoring",
        ],
        achievements: [
          "Reduced agent provisioning from ~1 week to under 1 minute",
          "Improved page load performance by 40%",
          "Achieved 99.9% platform uptime post-deployment",
          "Supported 10,000+ concurrent interactions/month",
          "Increased internal adoption by 70% within 3 months",
          "Reduced complex query response times by 60%",
        ],
        tech: [
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Python FastAPI",
          "PostgreSQL",
          "Kubernetes",
          "RAG",
          "CrewAI",
          "D3.js",
          "Prometheus",
          "Grafana",
        ],
      },
      {
        name: "Graph Analytics for Repair Data (GARD)",
        status: "Previous",
        description:
          "Built a graph-based analytics solution for efficient repair data exploration and business insights delivery.",
        bullets: [
          "Developed graph-based analytics using Neo4j and GraphQL for efficient querying and data analysis",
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
          "Built applications using the GRAND stack for dynamic graph data exploration.",
        bullets: [
          "Designed and developed applications using GraphQL, React, Apollo, and Neo4j",
          "Optimized GraphQL queries improving performance and user responsiveness",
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
          "Led migration of FerrisWheel & Iron Squirrel projects from WCS/JSP to Spring Boot, Node.js, Docker, and Kubernetes",
          "Designed and optimized CI/CD pipelines with Kubernetes and GitLab, reducing release cycles from 2 weeks to 3 days",
          "Enhanced application reliability by integrating Redis caching, improving response times by 30%",
          "Migrated customer-facing experiences to React + Node.js architecture, boosting engagement and page load speeds by 35%",
        ],
        achievements: [
          "Reduced deployment times by 40%",
          "Improved response times by 30% with Redis",
          "Boosted page load speeds by 35%",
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
          "Developed enterprise MERN stack applications supporting large concurrent user bases.",
        bullets: [
          "Built QUIZART, a MERN-stack quiz game handling 10K+ concurrent users via microservices",
          "Delivered Invest-VISA, an HR portal that streamlined processes and cut manual workflows by 50%",
          "Containerized applications with Docker, reducing environment setup time by 60%",
        ],
        achievements: [
          "Handled 10K+ concurrent users",
          "Cut manual workflows by 50%",
          "Reduced env setup time by 60%",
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
  description: string;
  longDescription: string;
  metrics: { label: string; value: string }[];
  tech: string[];
  gradient: string;
}

export const projects: ProjectShowcase[] = [
  {
    title: "AI Agent Management Platform",
    company: "Dell Technologies",
    description:
      "Full-stack platform automating the creation, deployment, and lifecycle management of AI-powered digital agents.",
    longDescription:
      "Transformed a previously manual, multi-team setup process into a self-service experience. Users configure, deploy, and manage AI agents with validation and intelligent defaults. Features include RAG pipelines, multi-agent orchestration, knowledge ingestion, and permission-filtered retrieval — all deployed on Kubernetes with full observability.",
    metrics: [
      { label: "Provisioning Time", value: "1 week → 1 min" },
      { label: "Platform Uptime", value: "99.9%" },
      { label: "Monthly Interactions", value: "10K+" },
      { label: "Adoption Growth", value: "+70%" },
    ],
    tech: [
      "React",
      "TypeScript",
      "Python FastAPI",
      "PostgreSQL",
      "Kubernetes",
      "RAG",
      "Multi-Agent AI",
      "Prometheus",
    ],
    gradient: "from-indigo-500 via-violet-500 to-purple-500",
  },
  {
    title: "Graph Analytics for Repair Data",
    company: "Dell Technologies",
    description:
      "Graph-based analytics solution using Neo4j for efficient repair data exploration and insights delivery.",
    longDescription:
      "Built a comprehensive graph analytics platform that leverages Neo4j's graph database capabilities combined with GraphQL for flexible querying. Frontend dashboards built with React and Next.js deliver actionable insights to business teams, with automated deployments via Docker and Kubernetes ensuring scalability.",
    metrics: [
      { label: "Query Efficiency", value: "Graph-optimized" },
      { label: "Deployment", value: "Fully Automated" },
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
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
  },
  {
    title: "Lowe's E-Commerce Modernization",
    company: "Lowe's",
    description:
      "Led the migration of Lowes.com from legacy monolithic systems to a modern microservices architecture.",
    longDescription:
      "Spearheaded the modernization of one of the largest home improvement e-commerce platforms. Migrated critical projects from WCS/JSP to Spring Boot and Node.js microservices, containerized with Docker and orchestrated on Kubernetes. Implemented Redis caching and optimized CI/CD pipelines for rapid, reliable releases.",
    metrics: [
      { label: "Deploy Time Reduction", value: "40%" },
      { label: "Response Time Boost", value: "30%" },
      { label: "Page Speed Boost", value: "35%" },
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
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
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
      "React.js",
      "Next.js",
      "Angular",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Material UI",
      "D3.js",
      "HTML5",
      "CSS3",
    ],
  },
  {
    category: "Backend & APIs",
    icon: "server",
    skills: [
      "Node.js",
      "Python FastAPI",
      "Express.js",
      "Spring Boot",
      "REST APIs",
      "GraphQL",
      "Streaming APIs",
    ],
  },
  {
    category: "AI & Intelligent Systems",
    icon: "brain",
    skills: [
      "RAG Pipelines",
      "Multi-Agent Orchestration",
      "LLM Integration",
      "Prompt Engineering",
      "Vector Search",
      "Semantic Chunking",
      "CrewAI",
      "Conversational AI",
    ],
  },
  {
    category: "Cloud & Infrastructure",
    icon: "cloud",
    skills: [
      "Docker",
      "Kubernetes",
      "AWS",
      "GitLab CI/CD",
      "Load Balancing",
      "Autoscaling",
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
      "Vector Databases",
    ],
  },
  {
    category: "Observability & Tools",
    icon: "activity",
    skills: [
      "Prometheus",
      "Grafana",
      "ELK Stack",
      "Loki",
      "Swagger",
      "RabbitMQ",
      "Istio",
      "JIRA",
    ],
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

export const certifications = [
  {
    name: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services",
    year: "2023",
  },
  {
    name: "MERN Stack Certification",
    issuer: "Wipro Technologies",
    year: "2016",
  },
  {
    name: "React – The Complete Guide (Next.js & Redux)",
    issuer: "Udemy",
    year: "2025",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
