// All site content lives here. Keep descriptions concise and grounded in real facts.
const github = "https://github.com/VedikaMohite10";

export type ProjectCategory = "All" | "AI & Backend" | "Mobile";

export interface Project {
  id: string;
  name: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, "All">;
  featured: boolean;
  repo: string;
  tagline: string;
  summary: string;
  points: string[];
  stats?: string[];
  tech: string[];
}

export interface TimelineEntry {
  id: string;
  timespan: string;
  title: string;
  organization: string;
  badge: string;
  kind: "degree" | "community" | "diploma" | "internship";
  summary: string;
  details: string[];
  tags?: string[];
  link?: { label: string; url: string };
}

export interface MindPhase {
  id: string;
  step: string;
  title: string;
  short: string;
  explanation: string;
  projectName: string;
  projectExample: string;
  flow: string[];
}

export interface CraftTheme {
  id: string;
  title: string;
  oneLiner: string;
  detail: string;
  accent: "violet" | "cyan";
  icon: "zap" | "layers" | "users" | "compass";
}

export type TechCategoryId =
  | "programming"
  | "backend"
  | "web-mobile"
  | "databases"
  | "ai-ml"
  | "devtools";

export interface TechItem {
  id: string;
  name: string;
  category: TechCategoryId;
  color: string;
  description: string;
}

export interface TechCategory {
  id: TechCategoryId;
  label: string;
  shortLabel: string;
  accent: "violet" | "cyan";
}

export const profile = {
  firstName: "Vedika",
  lastName: "Mohite",
  name: "Vedika Mohite",
  initials: "VM",
  eyebrow: "Vedika Mohite · IT Engineering Student",
  headingStart: "Building Ideas Into",
  headingAccent: "Reliable Software.",
  intro:
    "IT engineering student with 3+ years of hands-on coding experience across Java backend systems, full-stack web & mobile apps, and applied AI.",
  location: "Pune, India",
  institution: "Pune Institute of Computer Technology (PICT)",
  photo: "/photo.jpg",
  resume: "/resume.pdf",
  github,
  linkedin: "https://www.linkedin.com/in/vedika-mohite-8a7210380",
  email: "mohitevedika10@gmail.com",
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "journey", label: "Journey" },
  { id: "projects", label: "Projects" },
  { id: "mindset", label: "Process" },
  { id: "skills", label: "Stack" },
  { id: "contact", label: "Contact" },
];

export const timelineEntries: TimelineEntry[] = [
  {
    id: "pict",
    timespan: "2025 – Present",
    title: "B.E. Information Technology",
    organization: "Pune Institute of Computer Technology (PICT), Pune",
    badge: "CGPA 9.82",
    kind: "degree",
    summary:
      "Focusing on backend systems, data structures, and full-stack engineering while actively participating in hackathons.",
    details: [
      "Solved 300+ DSA problems to strengthen core problem-solving speed and accuracy.",
      "Active participant in college and competitive engineering hackathons.",
    ],
    tags: ["Pursuing", "300+ DSA", "Hackathons"],
  },
  {
    id: "pisb",
    timespan: "2025 – Present",
    title: "PICT IEEE Student Branch (PISB)",
    organization: "Member · Development & Design Management",
    badge: "IEEE Member",
    kind: "community",
    summary:
      "Contributing across engineering and design coordination for PICT's flagship technical community.",
    details: [
      "Contributed to the Credenz'26 Flutter app, published on Google Play.",
      "Managed design coordination alongside technical deliverables.",
    ],
    tags: ["Credenz'26", "Flutter", "Design Mgmt"],
    link: { label: "View Credenz'26", url: `${github}/Credenz-26` },
  },
  {
    id: "diploma",
    timespan: "2023 – 2025",
    title: "Diploma in Computer Engineering",
    organization: "Government Polytechnic Karad",
    badge: "1st Rank × 3 Yrs",
    kind: "diploma",
    summary:
      "Consistent 1st rank holder across all 3 years, paired with student tech and sports leadership.",
    details: [
      "Former Tech Head — INCEPTO'25: organized a state-level coding competition.",
      "Major Sports Secretary and Winner of Code Combat 2024 (state-level).",
    ],
    tags: ["Tech Head · INCEPTO'25", "Sports Secretary", "Code Combat '24"],
  },
  {
    id: "igap",
    timespan: "Jun – Aug 2024",
    title: "Android Development Intern",
    organization: "iGAP Technologies Private Ltd",
    badge: "Internship",
    kind: "internship",
    summary:
      "Built, styled, tested, and deployed production Android features collaboratively with the engineering team.",
    details: [
      "Developed Android application modules using Java, XML, and Firebase.",
      "Collaborated on UI implementation, debugging, and release verification.",
    ],
    tags: ["Java", "XML", "Firebase", "Android"],
  },
];

export const projects: Project[] = [
  {
    id: "sara-ai",
    name: "SARA AI (Sovereign Workbench)",
    shortTitle: "SARA AI",
    category: "AI & Backend",
    featured: true,
    repo: `${github}/SARA-GodLike`,
    tagline: "Self-Hosted Local AI Agent Workbench",
    summary:
      "A self-hosted AI agent workbench for organizations whose data cannot leave their premises.",
    points: [
      "Built with Python and FastAPI; runs Qwen 2.5 models locally through Ollama.",
      "Plan, act, observe agent loop with retries and automatic model routing.",
      "Document search (RAG) using bge-m3 embeddings and Qdrant.",
      "Runs code in a network-isolated Docker sandbox and generates Word, PowerPoint and Excel files.",
      "Records actions in a tamper-evident SHA-256 audit log.",
    ],
    stats: ["80% retrieval Hit@3 on 50 queries"],
    tech: ["Python", "FastAPI", "Ollama", "Qdrant", "Docker"],
  },
  {
    id: "loan-management",
    name: "AI-Powered Loan Management System",
    shortTitle: "Loan AI System",
    category: "AI & Backend",
    featured: true,
    repo: `${github}/LoanManagement`,
    tagline: "Automated OCR, Risk Scoring & Decisions",
    summary:
      "A Spring Boot backend that takes a loan application from upload to decision.",
    points: [
      "Reads PAN, Aadhaar, salary slip and bank statement files through an OCR service (FastAPI).",
      "Predicts repayment risk with a Scikit-Learn model served by Flask.",
      "Combines risk, fraud and business-rule scores into Approve, Reject or Manual Review.",
      "Secures customer and admin roles with JWT; generates PDF assessment reports.",
    ],
    tech: ["Java 17", "Spring Boot", "PostgreSQL", "FastAPI", "Scikit-Learn"],
  },
  {
    id: "smart-waste",
    name: "Smart Waste Management System",
    shortTitle: "Smart Waste App",
    category: "Mobile",
    featured: true,
    repo: `${github}/waste_management`,
    tagline: "Real-Time Civic Reporting & Tracking",
    summary: "A Flutter app connecting citizens, waste workers and admins.",
    points: [
      "Citizens report issues with photo and location, then track status.",
      "Workers mark attendance, share live location and update complaints.",
      "Admins assign streets, track workers on OpenStreetMap and view weekly performance.",
    ],
    tech: ["Flutter", "Dart", "Firebase Auth", "Firestore", "Realtime Database"],
  },
];

export const mindPhases: MindPhase[] = [
  {
    id: "deconstruct",
    step: "01",
    title: "Deconstruct",
    short: "Frame constraints",
    explanation:
      "I map data privacy, user roles, and edge cases before choosing tools or writing code.",
    projectName: "SARA AI",
    projectExample:
      "Keeping data fully on-premise drove local Ollama inference and isolated Docker execution.",
    flow: ["Problem", "Constraints", "Boundaries"],
  },
  {
    id: "architect",
    step: "02",
    title: "Architect",
    short: "Modular seams",
    explanation:
      "I split responsibilities behind clean REST contracts so each service stays focused and testable.",
    projectName: "Loan AI System",
    projectExample:
      "Spring Boot handles workflows and JWT security while FastAPI runs OCR and ML risk scoring.",
    flow: ["API Core", "Auth", "AI Services"],
  },
  {
    id: "build",
    step: "03",
    title: "Build & Ship",
    short: "Vertical slices",
    explanation:
      "I deliver working end-to-end flows early — linking schema, backend APIs, and responsive UI cleanly.",
    projectName: "Smart Waste App",
    projectExample:
      "Connected citizen, worker, and admin views via real-time Firebase sync and live maps.",
    flow: ["Schema", "Endpoints", "Interface"],
  },
  {
    id: "harden",
    step: "04",
    title: "Verify & Harden",
    short: "Proof & safety",
    explanation:
      "Reliability comes from retries, measured accuracy, sandboxing, and traceable audit trails.",
    projectName: "SARA AI",
    projectExample:
      "Evaluated RAG at 80% Hit@3, isolated code runs in Docker, and signed actions with SHA-256.",
    flow: ["Evaluate", "Isolate", "Audit"],
  },
];

export const craftThemes: CraftTheme[] = [
  {
    id: "problem-solving",
    title: "Problem Solving",
    oneLiner: "Breaking ambiguity into calm, structured steps.",
    detail:
      "I enjoy dissecting tricky constraints, weighing trade-offs early, and arriving at simple code that stays readable under pressure.",
    accent: "violet",
    icon: "zap",
  },
  {
    id: "systems-thinking",
    title: "Systems Thinking",
    oneLiner: "Designing parts that fit cleanly as scale grows.",
    detail:
      "From API boundaries to database schemas and data privacy, I think about how every component behaves together — not just in isolation.",
    accent: "cyan",
    icon: "layers",
  },
  {
    id: "leadership",
    title: "Leadership & Collaboration",
    oneLiner: "Connecting engineering craft with people and design.",
    detail:
      "Shipping good software is a team sport. I value clear communication, thoughtful handoffs, and helping teams move forward smoothly.",
    accent: "violet",
    icon: "users",
  },
  {
    id: "learning",
    title: "Continuous Learning",
    oneLiner: "Staying curious across backend, web, and AI.",
    detail:
      "I learn fastest by building — taking unfamiliar ideas like local LLMs or vector search and turning them into working systems.",
    accent: "cyan",
    icon: "compass",
  },
];

export const techCategories: TechCategory[] = [
  { id: "programming", label: "Programming", shortLabel: "Languages", accent: "violet" },
  { id: "backend", label: "Backend & APIs", shortLabel: "Backend", accent: "cyan" },
  { id: "web-mobile", label: "Web & Mobile", shortLabel: "Web / Mobile", accent: "violet" },
  { id: "databases", label: "Databases", shortLabel: "Databases", accent: "cyan" },
  { id: "ai-ml", label: "AI / ML", shortLabel: "AI / ML", accent: "violet" },
  { id: "devtools", label: "Developer Tools", shortLabel: "Tools", accent: "cyan" },
];

// Each technology appears exactly once — zero duplicates.
export const techItems: TechItem[] = [
  // Programming
  { id: "java", name: "Java", category: "programming", color: "#f89820", description: "Primary language for backend services, OOP design, and DSA." },
  { id: "python", name: "Python", category: "programming", color: "#3b82f6", description: "Used for FastAPI services, ML pipelines, and local AI agents." },
  { id: "cpp", name: "C++", category: "programming", color: "#659ad2", description: "Core language for algorithms and competitive problem solving." },
  { id: "dart", name: "Dart", category: "programming", color: "#00b4ab", description: "Powering cross-platform Flutter applications with clean state." },
  { id: "javascript", name: "JavaScript", category: "programming", color: "#f7df1e", description: "Interactive web logic across React frontends and Node APIs." },
  { id: "sql", name: "SQL", category: "programming", color: "#a78bfa", description: "Structured querying, joins, indexing, and schema modeling." },

  // Backend & APIs
  { id: "spring-boot", name: "Spring Boot", category: "backend", color: "#6db33f", description: "Production Java framework for REST APIs and business workflows." },
  { id: "node", name: "Node.js", category: "backend", color: "#5fa04e", description: "Lightweight JavaScript runtime for APIs and service tooling." },
  { id: "fastapi", name: "FastAPI", category: "backend", color: "#009688", description: "High-speed Python API framework for OCR and AI microservices." },
  { id: "rest", name: "REST APIs", category: "backend", color: "#38bdf8", description: "Clean, predictable resource contracts connecting clients and services." },
  { id: "jwt", name: "JWT", category: "backend", color: "#ec4899", description: "Stateless token authentication and role-based endpoint security." },
  { id: "hibernate", name: "Hibernate / JPA", category: "backend", color: "#bcae79", description: "ORM layer mapping Java domain models cleanly to SQL tables." },

  // Web & Mobile
  { id: "react", name: "React.js", category: "web-mobile", color: "#61dafb", description: "Component-driven UI library for modern responsive web apps." },
  { id: "html", name: "HTML", category: "web-mobile", color: "#e34f26", description: "Semantic, accessible markup forming every web interface." },
  { id: "css", name: "CSS", category: "web-mobile", color: "#38bdf8", description: "Responsive layouts, theming, and smooth micro-interactions." },
  { id: "flutter", name: "Flutter", category: "web-mobile", color: "#54c5f8", description: "Cross-platform mobile apps with real-time sync and smooth UI." },
  { id: "android", name: "Android", category: "web-mobile", color: "#3ddc84", description: "Native mobile development experienced during industry internship." },
  { id: "xml", name: "Java XML", category: "web-mobile", color: "#f97316", description: "Structured Android UI layouts built alongside Java activities." },

  // Databases
  { id: "postgresql", name: "PostgreSQL", category: "databases", color: "#4169e1", description: "Reliable relational database backing transactional Java systems." },
  { id: "mysql", name: "MySQL", category: "databases", color: "#00758f", description: "Popular relational store for structured web and academic projects." },
  { id: "firebase", name: "Firebase", category: "databases", color: "#ffca28", description: "Auth, Firestore, and Realtime DB powering live mobile apps." },
  { id: "qdrant", name: "Qdrant", category: "databases", color: "#dc2626", description: "Vector database powering fast semantic document search (RAG)." },
  { id: "mongodb", name: "MongoDB", category: "databases", color: "#47a248", description: "Flexible document storage for evolving JSON-first data models." },

  // AI / ML
  { id: "scikit", name: "Scikit-learn", category: "ai-ml", color: "#f7931e", description: "Classical ML models including repayment risk prediction." },
  { id: "xgboost", name: "XGBoost", category: "ai-ml", color: "#22d3ee", description: "Gradient boosting for high-accuracy tabular classification." },
  { id: "ollama", name: "Ollama", category: "ai-ml", color: "#e2e8f0", description: "Self-hosted local LLM serving for privacy-first AI systems." },
  { id: "rag", name: "RAG", category: "ai-ml", color: "#a855f7", description: "Retrieval-augmented generation grounded in private documents." },
  { id: "llm", name: "LLM", category: "ai-ml", color: "#818cf8", description: "Prompt orchestration, routing, and agentic tool execution." },

  // Developer Tools
  { id: "git", name: "Git", category: "devtools", color: "#f05032", description: "Version control, branching workflows, and clean commit history." },
  { id: "github", name: "GitHub", category: "devtools", color: "#e2e8f0", description: "Source hosting, collaborative pull requests, and project tracking." },
  { id: "docker", name: "Docker", category: "devtools", color: "#2496ed", description: "Reproducible containers and isolated code-execution sandboxes." },
  { id: "postman", name: "Postman", category: "devtools", color: "#ff6c37", description: "API testing, auth flows, and endpoint contract verification." },
  { id: "vscode", name: "VS Code", category: "devtools", color: "#007acc", description: "Fast polyglot editor for Python, web, and Flutter workflows." },
  { id: "intellij", name: "IntelliJ IDEA", category: "devtools", color: "#fe315d", description: "Deep refactoring and debugging IDE for Java & Spring Boot." },
];
