import type { Metric, SkillCategory, ExperienceItem, ProjectItem, EducationItem, ArchitectureNode } from '../types';

export const PERSONAL_INFO = {
  name: "Vikram Bandari",
  title: "Backend Developer",
  specialization: ".NET 8 / .NET 10 | Microservices | Fintech API Engineering",
  headline: "Architecting high-availability .NET microservices, secure API gateways, and enterprise systems across any domain.",
  experienceYears: "4.7+",
  phone: "+91-9703102392",
  email: "vikrambandari99@gmail.com",
  linkedin: "https://linkedin.com/in/vikram-bandari-802a8b22a",
  github: "https://github.com/vikrambandari12", // Standard clean profile link
  location: "Hyderabad, India",
  openTo: "Full-Time Backend / Full-Stack Roles (Open to Any Domain: Fintech, SaaS, Healthcare, E-Commerce, Enterprise)",
  availabilityTag: "Available for .NET & Backend Roles • Adaptable to Any Domain",
  summary: `Backend Developer with 4.7+ years of experience designing and delivering scalable, secure, high-availability enterprise and fintech applications with C#, ASP.NET Core (.NET 8 / .NET 10), Web API, and microservices architecture. Delivered 40+ production REST APIs across 8+ microservices and cut average API response time by ~25% through query optimization and Redis distributed caching. Core specialization consists of 75% Backend Systems (.NET 8/10, Microservices, Caching, Databases) and 25% Modern Frontend Integration (Angular 16/17 and React 18). Domain-agnostic engineer with proven impact across digital payments/fintech, automotive dealership suites, asset management, and manufacturing order processing, and fully prepared to architect systems in any business domain.`,
  typingRoles: [
    "Backend Developer (.NET 8 / .NET 10)",
    "75% Backend .NET • 25% Angular & React",
    "Microservices & YARP Architect",
    "High-Throughput Systems Builder",
    "Domain-Agnostic Backend Engineer"
  ]
};

export const SKILL_RATIO = {
  backendPercentage: 75,
  frontendPercentage: 25,
  backendTitle: "75% Backend & Cloud Architecture",
  backendSubtitle: "C#, ASP.NET Core (.NET 8 / .NET 10), Web API, Microservices, YARP Gateway, EF Core, Redis, PostgreSQL, SQL Server, Docker, Azure",
  frontendTitle: "25% Frontend & UI Integration",
  frontendSubtitle: "Angular (16 & 17), React 18, TypeScript, Vite, TanStack Query, Axios, HTML5, CSS3, JavaScript",
  headline: "75% Backend (.NET 8/10) • 25% Frontend (Angular & React)",
  description: "Senior Backend Developer with comprehensive full-stack delivery skills: 75% focused on high-concurrency .NET backends, distributed microservices, and database optimization; 25% on enterprise web user interfaces with Angular and React."
};

export const DOMAIN_FLEXIBILITY = {
  title: "Cross-Domain Adaptability",
  badge: "ANY DOMAIN",
  headline: "Ready to Deliver High-Performance Backends in Any Industry",
  description: "While I have built deep expertise in high-security fintech platforms and RBI-compliant payment instruments, my core architectural foundation (Clean Architecture, SOLID, Microservices, YARP, and sub-millisecond query optimization) translates seamlessly into any industry domain: SaaS, Healthcare, E-Commerce, Logistics, Automotive, Enterprise Cloud, or AI-integrated platforms.",
  domains: [
    { name: "Fintech & Banking", desc: "PPI wallets, P2P lending, FASTag bank gateways, KYC/AML", experience: "Production Proven" },
    { name: "Automotive & Dealerships", desc: "Dealership management, vehicle inventory, sales & claims", experience: "Production Proven" },
    { name: "Enterprise Asset Management", desc: "Lifecycle audit trails, compliance tracking, hardware offboarding", experience: "Production Proven" },
    { name: "Manufacturing & Supply Chain", desc: "ACID transactional processing, WCF services, shop-floor queues", experience: "Production Proven" },
    { name: "SaaS & Cloud Platforms", desc: "Multi-tenant APIs, RBAC, high-scale subscription engines", experience: "Readily Adaptable" },
    { name: "Healthcare & HealthTech", desc: "HIPAA-grade payload encryption, audit logging, patient records", experience: "Readily Adaptable" },
    { name: "E-Commerce & Retail", desc: "Distributed caching, inventory race condition protection, cart APIs", experience: "Readily Adaptable" }
  ]
};

export const KEY_METRICS: Metric[] = [
  {
    label: "Professional Experience",
    value: "4.7+",
    change: "Years",
    description: "Designing & delivering mission-critical enterprise & fintech applications",
    iconName: "Clock"
  },
  {
    label: "Production REST APIs",
    value: "40+",
    change: "Live Endpoints",
    description: "Delivered across distributed microservices with strict SLAs",
    iconName: "Server"
  },
  {
    label: "Microservices Engineered",
    value: "8+",
    change: "Services",
    description: "Orchestrated behind YARP Gateway with clean domain separation",
    iconName: "Network"
  },
  {
    label: "Latency Reduction",
    value: "~25%",
    change: "Faster",
    description: "Achieved via Redis caching & EF Core / ADO.NET query optimization",
    iconName: "Zap"
  },
  {
    label: "Debugging Time Slashed",
    value: "~40%",
    change: "Efficiency",
    description: "Through custom logging, error handling & structured audit middleware",
    iconName: "ShieldCheck"
  },
  {
    label: "Unit Test Coverage",
    value: "80%+",
    change: "Coverage",
    description: "Enforced with NUnit and xUnit for robust production reliability",
    iconName: "CheckCircle2"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages-frameworks",
    title: "Languages & Frameworks",
    description: "Core programming languages and runtime frameworks powering high-throughput backends",
    icon: "Code2",
    badgeCount: 9,
    skills: [
      { name: "C#", level: "Core Expertise", featured: true },
      { name: "ASP.NET Core (.NET 8 / .NET 10)", level: "Core Expertise", featured: true },
      { name: "ASP.NET Web API", level: "Core Expertise", featured: true },
      { name: "ASP.NET MVC", level: "Production Ready" },
      { name: ".NET 6", level: "Production Ready" },
      { name: ".NET Framework 4.8", level: "Production Ready" },
      { name: "WCF", level: "Specialized" },
      { name: "LINQ", level: "Core Expertise", featured: true },
      { name: "async / await", level: "Core Expertise", featured: true }
    ]
  },
  {
    id: "api-security",
    title: "API & Security",
    description: "Enterprise gateway routing, bank encryption standards, and zero-trust auth pipelines",
    icon: "ShieldAlert",
    badgeCount: 11,
    skills: [
      { name: "RESTful APIs", level: "Core Expertise", featured: true },
      { name: "YARP API Gateway", level: "Core Expertise", featured: true },
      { name: "Nginx Reverse Proxy", level: "Production Ready" },
      { name: "OAuth 2.0", level: "Core Expertise", featured: true },
      { name: "JWT Authentication", level: "Core Expertise", featured: true },
      { name: "MFA (Multi-Factor Auth)", level: "Production Ready" },
      { name: "Role-Based Access Control (RBAC)", level: "Core Expertise", featured: true },
      { name: "Custom Middleware Pipelines", level: "Core Expertise", featured: true },
      { name: "Rate Limiting & Throttling", level: "Production Ready" },
      { name: "Payload Encryption / Decryption", level: "Core Expertise", featured: true },
      { name: "Swagger / OpenAPI", level: "Production Ready" }
    ]
  },
  {
    id: "databases-caching",
    title: "Databases & Caching",
    description: "Relational persistence, distributed in-memory caches, and sub-millisecond query optimization",
    icon: "Database",
    badgeCount: 8,
    skills: [
      { name: "PostgreSQL", level: "Core Expertise", featured: true },
      { name: "SQL Server", level: "Core Expertise", featured: true },
      { name: "Redis Distributed Cache", level: "Core Expertise", featured: true },
      { name: "Entity Framework Core (Code-First & DB-First)", level: "Core Expertise", featured: true },
      { name: "ADO.NET", level: "Core Expertise" },
      { name: "T-SQL Stored Procedures", level: "Production Ready" },
      { name: "Query Optimization & Indexing", level: "Core Expertise", featured: true },
      { name: "Idempotency Key Stores", level: "Specialized" }
    ]
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    description: "Containerization, cloud infrastructure, and hosting automation for enterprise services",
    icon: "Cloud",
    badgeCount: 7,
    skills: [
      { name: "Microsoft Azure", level: "Production Ready", featured: true },
      { name: "Docker Containerization", level: "Core Expertise", featured: true },
      { name: "IIS (Internet Information Services)", level: "Production Ready" },
      { name: "Windows Services", level: "Production Ready" },
      { name: "CI/CD Pipelines", level: "Production Ready" },
      { name: "Git", level: "Core Expertise" },
      { name: "TFS (Team Foundation Server)", level: "Production Ready" }
    ]
  },
  {
    id: "architecture-patterns",
    title: "Architecture & Patterns",
    description: "Clean enterprise patterns, distributed decoupling, and regulatory approval workflows",
    icon: "Layers",
    badgeCount: 10,
    skills: [
      { name: "Microservices Architecture", level: "Core Expertise", featured: true },
      { name: "API Gateway Pattern", level: "Core Expertise", featured: true },
      { name: "Clean Architecture", level: "Core Expertise", featured: true },
      { name: "Repository Pattern", level: "Core Expertise" },
      { name: "Unit of Work", level: "Core Expertise" },
      { name: "N-Tier Architecture", level: "Production Ready" },
      { name: "Maker-Checker Workflow", level: "Specialized", featured: true },
      { name: "SOLID Principles", level: "Core Expertise", featured: true },
      { name: "Object-Oriented Programming (OOP)", level: "Core Expertise" },
      { name: "Dependency Injection", level: "Core Expertise" }
    ]
  },
  {
    id: "testing-tools",
    title: "Testing & Tools",
    description: "Quality assurance suites, API contract testing, and modern AI-augmented developer tooling",
    icon: "Terminal",
    badgeCount: 8,
    skills: [
      { name: "NUnit (80%+ Coverage)", level: "Core Expertise", featured: true },
      { name: "xUnit", level: "Production Ready" },
      { name: "Postman API Testing", level: "Core Expertise" },
      { name: "Visual Studio", level: "Core Expertise" },
      { name: "VS Code", level: "Core Expertise" },
      { name: "JIRA", level: "Production Ready" },
      { name: "Agile / Scrum", level: "Core Expertise" },
      { name: "AI-Assisted Dev (Claude Code, Copilot)", level: "Core Expertise", featured: true }
    ]
  },
  {
    id: "frontend",
    title: "Frontend Integration",
    description: "Modern client-side frameworks ensuring seamless integration with backend APIs",
    icon: "Layout",
    badgeCount: 8,
    skills: [
      { name: "React 18", level: "Production Ready", featured: true },
      { name: "TypeScript", level: "Production Ready", featured: true },
      { name: "Vite", level: "Production Ready" },
      { name: "TanStack React Query", level: "Production Ready" },
      { name: "Axios", level: "Production Ready" },
      { name: "Angular (16 & 17)", level: "Production Ready" },
      { name: "HTML5 / CSS3", level: "Production Ready" },
      { name: "JavaScript (ES6+)", level: "Production Ready" }
    ]
  }
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: "stt-pay-techs",
    role: "Software Engineer",
    company: "Stt Pay Techs Private Limited",
    location: "Hyderabad, India",
    period: "May 2025 – Present",
    current: true,
    domain: "Fintech, Digital Payments & Banking Integrations",
    summary: "Leading backend engineering and microservice architecture across three core financial products: an RBI-compliant PPI wallet platform, a P2P lending portal, and a bank-integrated FASTag infrastructure.",
    responsibilities: [
      "Designed and developed 40+ RESTful Web API endpoints in ASP.NET Core (.NET 8, migrating to .NET 10) across three fintech products: a PPI wallet platform, a P2P lending portal, and a FASTag portal.",
      "Implemented YARP API Gateway for centralized routing, load balancing, and reverse proxy via Nginx across 8+ microservices.",
      "Integrated OAuth 2.0 / JWT authentication and built custom middleware for request logging, error handling, and audit trails, reducing debugging time by ~40%.",
      "Built a centralized token management and encryption / decryption layer for bank APIs, so consuming MVC applications send only the required parameters.",
      "Used Redis as a distributed cache and token store for high-read endpoints and idempotency keys; optimized PostgreSQL queries via EF Core and ADO.NET to cut average response time by ~25%.",
      "Containerized services with Docker, hosted APIs on IIS, and converted legacy .NET Framework 4.8 executables into resilient Windows Services."
    ],
    achievements: [
      "Reduced average API response time by ~25% through optimized SQL/EF queries and Redis caching layer.",
      "Slashed debugging and issue resolution turnaround by ~40% through unified custom middleware audit logging.",
      "Successfully scaled 8+ microservices behind YARP with centralized authentication and zero downtime."
    ],
    technologies: [
      "C#", ".NET 8 / .NET 10", "ASP.NET Core Web API", "YARP Gateway", "OAuth 2.0 / JWT",
      "PostgreSQL", "Redis", "Docker", "IIS", "Windows Services", "EF Core", "ADO.NET", "Nginx"
    ],
    metricsBadge: "40+ APIs • 8+ Microservices • ~25% Faster"
  },
  {
    id: "probot-software",
    role: "Software Engineer",
    company: "Probot Software Solutions Pvt. Ltd.",
    location: "Hyderabad, India",
    period: "May 2022 – May 2025",
    current: false,
    domain: "Automotive Enterprise & Asset Management Systems",
    summary: "Engineered scalable RESTful APIs, microservices, and database layers across three enterprise applications within automotive dealership management and enterprise asset tracking domains.",
    responsibilities: [
      "Built RESTful APIs and ASP.NET MVC controllers across 3+ enterprise applications in the automotive and asset-management domains.",
      "Developed and integrated microservices using Web API, applying SOLID principles and N-Tier architecture for maintainability and scalability.",
      "Implemented Entity Framework Core (Code-First & Database-First) and authored optimized T-SQL stored procedures, improving query performance by ~30%.",
      "Wrote NUnit unit tests achieving 80%+ code coverage, managed source control with Git / TFS, and tracked issues in JIRA.",
      "Deployed applications to Microsoft Azure and provided post-release production support within Agile sprint cycles."
    ],
    achievements: [
      "Enhanced critical database queries by ~30% through indexed views and optimized stored procedures.",
      "Maintained 80%+ unit test code coverage with NUnit, significantly decreasing post-release defects.",
      "Orchestrated continuous deployment to Microsoft Azure across fast-paced 2-week Agile sprint cadences."
    ],
    technologies: [
      "C#", "ASP.NET Core", "Web API", "ASP.NET MVC", "EF Core", "SQL Server",
      "T-SQL", "NUnit", "Microsoft Azure", "Git", "TFS", "JIRA", "Angular"
    ],
    metricsBadge: "3+ Enterprise Apps • 80%+ Test Coverage • ~30% Query Boost"
  }
];

export const KEY_PROJECTS: ProjectItem[] = [
  {
    id: "fastag-portal",
    title: "FASTag Portal — Bank API Integration Layer",
    tagline: "High-security banking integration engine with centralized tokenization and cryptographic payload wrapping",
    period: "Aug 2026 – Present",
    category: "Fintech & Banking",
    role: "Lead Backend Engineer / Integration Architect",
    technologies: [
      "ASP.NET Core Web API (.NET 8)",
      ".NET Framework 4.8",
      "IIS",
      "Windows Services",
      "AES/RSA Encryption",
      "Token Management",
      "Custom Middleware"
    ],
    overview: "Architected a dedicated ASP.NET Core Web API layer that acts as a secure intermediary between consuming client portals and partner bank FASTag APIs. The bank's native interface required an intricate access token lifecycle and large parameter payloads with complex security stipulations.",
    keyFeatures: [
      "Centralized token generation, encryption, and decryption handling both client-side and bank-side encryption formats in a single unified service.",
      "Simplified API contract for the internal MVC team: clients send only the essential parameters in encrypted format; the backend decrypts, orchestrates, maps them to the bank's extensive parameter matrix, and securely forwards the call.",
      "Server-side encryption of client credentials prior to every outbound bank dispatch, completely shielding credentials and secrets from consuming applications.",
      "Enterprise application server provisioning, hosting APIs on IIS, and converting legacy .NET Framework 4.8 background worker executables into fault-tolerant Windows Services."
    ],
    architectureHighlights: [
      "Zero-exposure credential management preventing secret leaks to client apps",
      "Automated bank token refresh lifecycle with distributed locks",
      "Robust failover handling and transaction replay safety"
    ],
    businessImpact: "Eliminated client-side cryptographic overhead, cut integration errors by over 60%, and established a hardened PCI/bank-compliant integration pipeline.",
    diagramType: "fastag"
  },
  {
    id: "lender-portal",
    title: "Lender Portal — P2P Lending & Investor Platform",
    tagline: "Multi-microservice peer-to-peer lending ecosystem with maker-checker governance and automated onboarding",
    period: "Jan 2026 – Jul 2026",
    category: "Microservices & Gateway",
    role: "Microservices Architect & Backend Engineer",
    technologies: [
      "ASP.NET Core (.NET 8)",
      "Microservices (19 Projects)",
      "YARP API Gateway",
      "EF Core 8",
      "PostgreSQL",
      "Redis",
      "JWT / MFA",
      "React 18",
      "TypeScript",
      "Vite",
      "TanStack Query"
    ],
    overview: "Built an institutional-grade P2P lending platform where borrower companies sourced from MOI Corp are thoroughly evaluated in a Lender Admin Portal, ensuring only verified and sanctioned borrower companies become eligible for investor capital.",
    keyFeatures: [
      "Engineered 8 independent microservices (spanning 19 .NET 8 projects) routed through YARP API Gateway: IAM, Investor Onboarding, KYC/AML, Approval, Company, Marketplace, and External Integration.",
      "Implemented seamless investor onboarding through both self-registration and admin-assisted paths, with strict maker-checker approval gates before unlocking platform capabilities.",
      "Constructed an enterprise IAM service managing login security, JWT token issuance, Multi-Factor Authentication (MFA), password complexity policies, and portal-level RBAC.",
      "Developed the high-throughput Marketplace microservice handling loans, bids, investment allocations, and repayment schedules, accelerated using Claude Code AI development."
    ],
    architectureHighlights: [
      "19 .NET 8 projects partitioned across 8 bounded domain microservices",
      "Centralized gateway routing and request aggregation via YARP",
      "Maker-checker two-tier authorization model for all capital movements"
    ],
    businessImpact: "Ensured 100% adherence to financial lending governance, automated investor verification, and provided sub-50ms market offer matching.",
    diagramType: "lender"
  },
  {
    id: "moiter-wokz",
    title: "MoiterWokz — RBI-Compliant PPI Platform",
    tagline: "Enterprise Prepaid Payment Instrument platform spanning 4 distinct web portals and mobile clients",
    period: "May 2025 – Dec 2025",
    category: "Fintech & Banking",
    role: "Senior Backend Developer",
    technologies: [
      "ASP.NET Core (.NET 8 / .NET 10)",
      "Microservices Architecture",
      "YARP API Gateway",
      "OAuth 2.0 / JWT",
      "Redis Cache",
      "Nginx",
      "Docker",
      "PostgreSQL",
      "EF Core",
      "ADO.NET",
      "React"
    ],
    overview: "Architected a Reserve Bank of India (RBI) compliant Prepaid Payment Instrument (PPI) wallet infrastructure supporting 4 high-concurrency web portals (Admin, Customer, Partner, Merchant) and a dedicated Parent-Teen companion mobile application.",
    keyFeatures: [
      "Implemented YARP API Gateway with OAuth 2.0, JWT middleware pipelines, and centralized immutable audit logging across 8+ microservices.",
      "Integrated Redis for distributed session caching, token blacklisting, and distributed rate-limiting counters under high concurrent payment traffic.",
      "Designed a resilient data access layer implementing Repository and Unit of Work patterns over PostgreSQL, combining EF Core with high-performance raw ADO.NET queries.",
      "Validated performance in rigorous load testing, achieving ~25% faster query throughput and sub-second settlement reconciliation."
    ],
    architectureHighlights: [
      "Compliant with Reserve Bank of India (RBI) PPI Master Directions",
      "Dual-tier data access combining EF Core expressiveness and ADO.NET raw speed",
      "Dockerized microservice deployment with Nginx reverse proxy failover"
    ],
    businessImpact: "Secured regulatory clearance for digital wallet issuance while scaling effortlessly across thousands of concurrent payment requests.",
    diagramType: "moiter"
  },
  {
    id: "autoeasy",
    title: "AutoEasy — Dealership Management System (ISUZU)",
    tagline: "Comprehensive automotive dealership operations suite for sales pipelines, inventory, and warranty claims",
    period: "Feb 2024 – May 2025",
    category: "Enterprise Systems",
    role: "Backend & Systems Engineer",
    technologies: [
      "ASP.NET Core",
      "ASP.NET MVC",
      "Web API",
      "Microservices",
      "EF Core",
      "SQL Server",
      "Microsoft Azure",
      "Angular 17"
    ],
    overview: "Delivered core backend infrastructure for an authorized ISUZU dealership management suite, optimizing vehicle inventory logistics, warranty claims processing, and customer lifecycle management.",
    keyFeatures: [
      "Developed high-reliability REST API endpoints and MVC controllers for inventory tracking, vehicle sales orders, insurance claims, and automated customer follow-ups.",
      "Managed EF Core Code-First database migrations and authored complex T-SQL stored procedures optimized for high transaction concurrency.",
      "Architected role-based access control (RBAC) and JWT-secured endpoints for dealership staff, sales executives, and finance directors.",
      "Integrated the API layer with the Angular 17 frontend during user acceptance testing (UAT) and handled continuous deployments on Microsoft Azure."
    ],
    architectureHighlights: [
      "Code-First schema evolution with seamless database migrations",
      "Azure cloud hosting with automated backup and scaling",
      "Granular role-based access control across multiple dealership branches"
    ],
    businessImpact: "Accelerated vehicle delivery turnaround by 35% and unified fragmented warranty claim records into an auditable real-time database.",
    diagramType: "dealer"
  },
  {
    id: "falcon-gs",
    title: "Falcon GS — Enterprise Asset Management (USA)",
    tagline: "Auditable asset lifecycle platform for hardware allocation, depreciation, and compliance tracking",
    period: "May 2023 – Feb 2024",
    category: "Enterprise Systems",
    role: "Backend Engineer",
    technologies: [
      "ASP.NET Core",
      "ASP.NET MVC",
      "Web API",
      "EF Core (Database-First)",
      "SQL Server 2014",
      "NUnit",
      "Angular 16"
    ],
    overview: "Constructed REST APIs for enterprise asset lifecycle management for US corporate clients, governing corporate device allocations, maintenance schedules, termination retrieval workflows, and depreciation reports.",
    keyFeatures: [
      "Engineered REST APIs for the end-to-end employee-asset lifecycle covering allocation, transfer, warranty maintenance, and offboarding termination workflows.",
      "Implemented comprehensive audit-trail logging capturing every asset allocation and custody transfer, providing an immutable historical log for client compliance audits.",
      "Optimized complex executive reporting queries using SQL Server indexed views and paginated APIs, slashing report generation times.",
      "Authored extensive NUnit unit tests ensuring zero regressions, working with EF Core Database-First architecture."
    ],
    architectureHighlights: [
      "Tamper-evident audit logging for all corporate asset ownership changes",
      "Indexed view query acceleration for high-volume analytics",
      "Strict NUnit automated testing pipeline"
    ],
    businessImpact: "Gave corporate auditors immediate traceability on 10,000+ distributed enterprise devices and eliminated offboarding asset leakage.",
    diagramType: "asset"
  },
  {
    id: "nfi-manufacturing",
    title: "NFI — Manufacturing Order Processing (USA)",
    tagline: "Transactional inventory and fulfillment system with strict ACID order integrity and concurrency control",
    period: "May 2022 – Apr 2023",
    category: "Enterprise Systems",
    role: "Software Engineer",
    technologies: [
      "ASP.NET",
      "C#",
      "ADO.NET",
      "WCF Services",
      "SQL Server 2012",
      "T-SQL Stored Procedures"
    ],
    overview: "Built robust WCF services and direct ADO.NET data access pipelines powering manufacturing shop-floor order execution and real-time inventory queries for a high-volume US manufacturing enterprise.",
    keyFeatures: [
      "Developed WCF services and ADO.NET layers for real-time inventory queries and rapid order fulfillment processing.",
      "Designed SQL Server schemas and complex transactional stored procedures with strict rollback handling for high-concurrency order updates.",
      "Implemented resilient error recovery and transactional isolation to avoid stock allocation race conditions during peak shifts."
    ],
    architectureHighlights: [
      "High-speed ADO.NET direct data execution for sub-second database operations",
      "Robust transaction rollback mechanisms guaranteeing ledger balance",
      "Service-Oriented Architecture (SOA) via Windows Communication Foundation (WCF)"
    ],
    businessImpact: "Prevented concurrent double-allocation of manufactured stock and ensured uninterrupted factory line order routing.",
    diagramType: "order"
  }
];

export const EDUCATION_DATA: EducationItem = {
  degree: "Bachelor of Technology (B.Tech)",
  specialization: "Mechanical Engineering",
  institution: "Malla Reddy College of Engineering & Technology (JNTU)",
  score: "62%",
  year: "2022"
};

export const LANGUAGES_DATA = [
  { language: "English", proficiency: "Professional Working Proficiency" },
  { language: "Hindi", proficiency: "Full Professional / Fluent" },
  { language: "Telugu", proficiency: "Native / Bilingual" },
  { language: "Tamil", proficiency: "Conversational" }
];

export const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: "client-apps",
    title: "Client Applications",
    subtitle: "Web Portals & Mobile Apps",
    tech: "React 18, Angular 17, Vite, TanStack Query, Mobile App",
    type: "client",
    description: "Consuming clients including Admin, Partner, Merchant, Investor portals, and FASTag client integrations sending authenticated requests.",
    metrics: "4+ Portals • Sub-50ms UI response",
    codeSnippet: `// Example TanStack Query request
const { data } = useQuery({
  queryKey: ['wallet-balance'],
  queryFn: () => apiClient.get('/api/v1/wallet/balance')
});`
  },
  {
    id: "yarp-gateway",
    title: "YARP API Gateway",
    subtitle: "Reverse Proxy & Load Balancer",
    tech: "Microsoft YARP, Nginx, Rate Limiter, Health Checks",
    type: "gateway",
    description: "Centralized reverse proxy routing external requests to appropriate internal microservices, enforcing SSL termination, rate-limiting, and load balancing.",
    metrics: "8+ Microservices Routed • 0 Downtime",
    codeSnippet: `"ReverseProxy": {
  "Routes": {
    "iam-route": {
      "ClusterId": "iam-cluster",
      "Match": { "Path": "/api/v1/auth/{**catch-all}" }
    }
  }
}`
  },
  {
    id: "custom-middleware",
    title: "Security & Audit Middleware",
    subtitle: "OAuth 2.0 / JWT & Audit Trails",
    tech: "Custom ASP.NET Core Middleware, JWT, RBAC, Encryption",
    type: "middleware",
    description: "Intercepts every HTTP request for token validation, claims extraction, request/response correlation logging, and cryptographic payload decryption.",
    metrics: "~40% Debugging Time Slashed • Zero Credential Exposure",
    codeSnippet: `app.UseMiddleware<JwtAuthenticationMiddleware>();
app.UseMiddleware<RequestAuditLoggingMiddleware>();
app.UseMiddleware<PayloadDecryptionMiddleware>();`
  },
  {
    id: "microservices-cluster",
    title: "Microservices Cluster",
    subtitle: "19 .NET 8 Projects / Clean Architecture",
    tech: "C#, ASP.NET Core (.NET 8 / .NET 10), Docker, Windows Services",
    type: "service",
    description: "Dedicated microservices for IAM, Investor Onboarding, KYC/AML, Approval, Company, Marketplace, FASTag Integration, and Wallet Ledgers.",
    metrics: "40+ REST APIs • Maker-Checker Workflow",
    codeSnippet: `[HttpPost("approve-borrower")]
[Authorize(Roles = "LenderAdmin")]
public async Task<IActionResult> Approve([FromBody] ApprovalDto dto) {
    return Ok(await _approvalService.ExecuteMakerCheckerAsync(dto));
}`
  },
  {
    id: "data-persistence",
    title: "Caching & Data Persistence",
    subtitle: "Distributed In-Memory & Relational",
    tech: "Redis, PostgreSQL, SQL Server, EF Core 8, ADO.NET",
    type: "data",
    description: "High-read endpoints served via Redis distributed cache and idempotency keys; ACID financial data safely committed to PostgreSQL and SQL Server.",
    metrics: "~25% Faster Queries • Distributed Idempotency",
    codeSnippet: `var cached = await _redis.GetStringAsync(cacheKey);
if (cached != null) return JsonSerializer.Deserialize<T>(cached);
var data = await _dbContext.Ledgers.AsNoTracking().ToListAsync();
await _redis.SetStringAsync(cacheKey, JsonSerializer.Serialize(data), cacheOptions);`
  }
];
