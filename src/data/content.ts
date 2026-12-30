// Central source of truth for portfolio content.
// Strictly factual and grounded in Vedika Mohite's verified details, resume, and repositories.

const github = "https://github.com/VedikaMohite10";

export type ProjectCategory = "All" | "AI & Backend" | "Mobile";

export interface ProjectArchitectureStep {
  label: string;
  detail: string;
}

export interface Project {
  id: string;
  name: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, "All">;
  featured: boolean;
  repo: string;
  liveDemo?: string;
  roleSummary: string;
  problem: string;
  solution: string;
  contribution: string[];
  outcomes?: string[];
  tech: string[];
  architecture: ProjectArchitectureStep[];
  visual?: {
    kind: "phone-screenshot" | "desktop-screenshot";
    src: string;
    alt: string;
    frameLabel?: string;
  };
}

export interface JourneyEntry {
  id: string;
  timespan: string;
  title: string;
  institution: string;
  location?: string;
  kind: "education" | "community" | "experience";
  highlightMetric?: string;
  summary: string;
  points: string[];
  link?: { label: string; url: string };
}

export interface AcademicAchievement {
  id: string;
  title: string;
  institution: string;
  timespan?: string;
  subtitle: string;
  featured?: boolean;
}

export interface CertificateEntry {
  id: string;
  title: string;
  issuer: string;
  date: string;
  url: string;
}

export type TechCategoryId =
  | "programming"
  | "backend"
  | "frontend-mobile"
  | "databases"
  | "ai-ml"
  | "tools";

export interface TechItem {
  id: string;
  name: string;
  category: TechCategoryId;
  usage: string;
}

export interface TechCategory {
  id: TechCategoryId;
  title: string;
  items: TechItem[];
}

export const profile = {
  greeting: "Hello, I'm",
  name: "Vedika Mohite",
  initials: "VM",
  designation: "Software Engineer | Backend, Full-Stack & Applied AI",
  description:
    "IT Engineering student at Pune Institute of Computer Technology with hands-on experience in Java backend systems, full-stack development, mobile applications, and applied AI.",
  location: "Pune, India",
  photo: "/photo.jpg",
  resume: "/vedika_resume.pdf",
  resumeFilename: "vedika_resume.pdf",
  github,
  githubHandle: "VedikaMohite10",
  linkedin: "https://www.linkedin.com/in/vedika-mohite-8a7210380",
  linkedinHandle: "vedika-mohite-8a7210380",
  email: "mohitevedika10@gmail.com",
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export const credibilityHighlights = [
  { value: "9.82", label: "CGPA at PICT" },
  { value: "Gold Medalist", label: "Diploma in Computer Engg." },
  { value: "300+", label: "DSA Problems Solved" },
  { value: "3+ Years", label: "Hands-on Coding Experience" },
];

export const journeyEntries: JourneyEntry[] = [
  {
    id: "pict",
    timespan: "2025 – 2028",
    title: "B.Tech in Information Technology",
    institution: "Pune Institute of Computer Technology (PICT), Pune",
    kind: "education",
    highlightMetric: "CGPA 9.82",
    summary:
      "Pursuing undergraduate studies with a strong focus on backend engineering, data structures, DBMS, and full-stack software development.",
    points: [
      "Solved 300+ DSA problems across core algorithmic and data structure topics.",
      "Active participant in college and competitive engineering hackathons.",
    ],
  },
  {
    id: "pisb",
    timespan: "2026 – Present",
    title: "Member — PICT IEEE Student Branch (PISB)",
    institution: "Pune Institute of Computer Technology, Pune",
    kind: "community",
    summary:
      "Active member contributing to PICT IEEE Student Branch's flagship technical festival app.",
    points: [
      "Contributed to the Credenz'26 Flutter app for the annual tech fest, published on Google Play.",
    ],
    link: { label: "Credenz'26 Repository", url: `${github}/Credenz-26` },
  },
  {
    id: "diploma",
    timespan: "2023 – 2025",
    title: "Diploma in Computer Engineering",
    institution: "Government Polytechnic Karad",
    location: "Karad, Maharashtra",
    kind: "education",
    highlightMetric: "95.89% · Gold Medalist",
    summary:
      "Graduated as Gold Medalist and consistent First Rank Holder from 2023–2025, balancing academic distinction with technical and sports leadership.",
    points: [
      "Secured 95.89% in final year and maintained First Rank consistently across 2023–2025.",
      "Former Tech Head — INCEPTO'25: organized a state-level coding competition.",
      "Major Sports Secretary and Winner of Code Combat 2024 (state-level coding competition).",
    ],
  },
  {
    id: "igap",
    timespan: "Jun – Aug 2024",
    title: "Android Development Intern",
    institution: "iGAP Technologies Private Ltd",
    kind: "experience",
    highlightMetric: "Internship",
    summary:
      "Hands-on industry internship building native Android application modules collaboratively within a development team.",
    points: [
      "Developed Android features using Java, XML, and Firebase.",
      "Assisted with UI design, debugging, testing, and application deployment.",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "sara-ai",
    name: "SARA AI — Sovereign Workbench",
    shortTitle: "SARA AI",
    category: "AI & Backend",
    featured: true,
    repo: `${github}/SARA-GodLike`,
    roleSummary: "Self-Hosted Local AI Agent Workbench",
    problem:
      "Organizations working with sensitive internal data often cannot send proprietary documents or execution tasks to external cloud AI APIs.",
    solution:
      "A fully self-hosted AI agent workbench that runs local models, searches private documents via RAG, executes generated code safely, and maintains tamper-evident audit records on-premise.",
    contribution: [
      "Built the backend orchestration layer in Python and FastAPI running Qwen 2.5 models locally through Ollama.",
      "Implemented a plan, act, observe agent loop with retry handling and automatic model routing.",
      "Engineered document search (RAG) using bge-m3 embeddings indexed in Qdrant.",
      "Added network-isolated Docker sandbox execution and automated Word, PowerPoint, and Excel file generation.",
      "Recorded every agent action in a tamper-evident SHA-256 audit log.",
    ],
    outcomes: ["80% retrieval Hit@3 on 50 evaluation queries"],
    tech: ["Python", "FastAPI", "Ollama", "Qdrant", "Docker"],
    architecture: [
      { label: "FastAPI Orchestrator", detail: "Plan / act / observe loop & model routing" },
      { label: "Private RAG Index", detail: "bge-m3 embeddings + Qdrant vector store" },
      { label: "Local Inference", detail: "Qwen 2.5 served on-premise via Ollama" },
      { label: "Isolated Execution", detail: "Network-isolated Docker sandbox" },
      { label: "Audit Trail", detail: "Tamper-evident SHA-256 action log" },
    ],
    visual: {
      kind: "desktop-screenshot",
      src: "/sara-ai-screenshot.jpg",
      alt: "SARA AI Sovereign Workbench desktop chat interface running local qwen2.5:7b-instruct model",
      frameLabel: "SARA AI · Local Workbench",
    },
  },
  {
    id: "loan-management",
    name: "AI-Powered Loan Management System",
    shortTitle: "Loan Management System",
    category: "AI & Backend",
    featured: false,
    repo: `${github}/LoanManagement`,
    roleSummary: "End-to-End Automated Loan Lifecycle Backend",
    problem:
      "Manual loan evaluation slows down verification, introduces inconsistency across document checks, and makes risk assessment difficult to trace.",
    solution:
      "A Spring Boot backend that automates a loan application from document upload through OCR extraction, ML risk prediction, fraud scoring, and structured final decisioning.",
    contribution: [
      "Integrated a FastAPI OCR service to parse PAN, Aadhaar, salary slip, and bank statement documents.",
      "Connected a Scikit-learn repayment risk model served via Flask.",
      "Designed a weighted decision engine combining risk, fraud, and business-rule scores into Approve, Reject, or Manual Review.",
      "Secured customer and admin roles using JWT and generated PDF assessment reports.",
    ],
    tech: ["Java", "Spring Boot", "PostgreSQL", "FastAPI", "Scikit-learn"],
    architecture: [
      { label: "Document Upload", detail: "PAN, Aadhaar, salary & bank statements" },
      { label: "OCR Service", detail: "FastAPI extraction microservice" },
      { label: "Risk Scoring", detail: "Scikit-learn model served via Flask" },
      { label: "Decision Engine", detail: "JWT-secured workflow + PDF report" },
    ],
    visual: {
      kind: "desktop-screenshot",
      src: "/loan-management-postman.jpg",
      alt: "Postman screenshot showing POST /api/loan-applications returning 201 Created JSON risk and decision response",
      frameLabel: "Postman · POST /api/loan-applications",
    },
  },
  {
    id: "smart-waste",
    name: "Smart Waste Management System",
    shortTitle: "Smart Waste Management",
    category: "Mobile",
    featured: false,
    repo: `${github}/waste_management`,
    roleSummary: "Role-Based Civic Tracking Mobile Application",
    problem:
      "Manual waste complaint handling lacks real-time visibility across citizens reporting issues, field workers resolving them, and administrators monitoring street coverage.",
    solution:
      "A Flutter application connecting citizens, waste workers, and administrators with real-time complaint tracking, attendance, live location updates, and operational oversight.",
    contribution: [
      "Built citizen workflows for submitting complaints with photo and location data and tracking resolution status.",
      "Implemented worker features for attendance marking, live location sharing, and complaint status updates.",
      "Developed admin views for street assignment, OpenStreetMap worker tracking, and weekly performance monitoring.",
    ],
    tech: ["Flutter", "Dart", "Firebase"],
    architecture: [
      { label: "Citizen App", detail: "Photo & geo-tagged issue reporting" },
      { label: "Firebase Sync", detail: "Auth, Firestore & Realtime Database" },
      { label: "Worker Tracking", detail: "Attendance & live location updates" },
      { label: "Admin Console", detail: "OpenStreetMap & weekly analytics" },
    ],
    visual: {
      kind: "phone-screenshot",
      src: "/smart-waste-screenshot.jpg",
      alt: "Smart Waste Management System admin dashboard showing cleaned, in-progress, and reported counts with weekly performance chart",
    },
  },
  {
    id: "credenz-26",
    name: "Credenz'26 — PICT IEEE Student Branch App",
    shortTitle: "Credenz'26",
    category: "Mobile",
    featured: false,
    repo: `${github}/Credenz-26`,
    roleSummary: "Event Management Mobile Application",
    problem:
      "Managing a technical festival with multiple technical and non-technical events requires a unified mobile flow for discovery, registration, cart checkout, and pass access.",
    solution:
      "A Flutter-based mobile application for PICT IEEE Student Branch's Credenz'26 technical festival, bringing event browsing, authentication, cart and order confirmation, event passes, and participant profiles together.",
    contribution: [
      "Designed and implemented the majority of application screens with consistent navigation and responsive layout across devices (as part of the PISB app development team).",
      "Worked across screen flow and navigation logic inside BottomNavShell and dedicated technical / non-technical event modules.",
      "Collaborated within a Provider-based architecture backed by REST services (auth, cart, order, pass, profile) and Shared Preferences session storage.",
    ],
    tech: ["Flutter", "Dart", "Provider", "REST APIs", "HTTP", "Shared Preferences"],
    architecture: [
      { label: "Auth & Session", detail: "Login, signup, OTP reset & SharedPreferences tokens" },
      { label: "Event Discovery", detail: "Technical & non-technical event browsing & details" },
      { label: "Cart & Orders", detail: "Team details, price lookup, checkout & order history" },
      { label: "Passes & Profile", detail: "Event pass status, profile management & updates" },
    ],
    visual: {
      kind: "phone-screenshot",
      src: "/credenz26-screenshot.jpg",
      alt: "Credenz'26 mobile app home screen showing Non-Tech Zone, Tech Zone, and Buy Pass controls",
    },
  },
];

export const academicAchievements: AcademicAchievement[] = [
  {
    id: "gold-medal",
    title: "Gold Medalist",
    institution: "Government Polytechnic Karad",
    timespan: "2023–2025",
    subtitle: "Consistent 1st Rank Holder | Final Year: 95.89%",
    featured: true,
  },
  {
    id: "pict-excellence",
    title: "9.82 CGPA",
    institution: "Pune Institute of Computer Technology",
    subtitle: "B.Tech in Information Technology",
  },
];

export const certifications: CertificateEntry[] = [
  {
    id: "flutter-udemy",
    title: "Flutter & Dart — The Complete Guide",
    issuer: "Udemy",
    date: "December 2025",
    url: "https://ude.my/UC-a83ff9f8-8d5a-424d-934d-0b22c5bd418e",
  },
  {
    id: "spring-ai-udemy",
    title: "Java Spring Framework, Spring Boot & Spring AI — Gen AI",
    issuer: "Udemy",
    date: "June 2026",
    url: "https://ude.my/UC-755bce30-b915-497c-b524-222e91056e8c",
  },
];

export const techCategories: TechCategory[] = [
  {
    id: "programming",
    title: "Programming Languages",
    items: [
      { id: "java", name: "Java", category: "programming", usage: "Backend APIs in Loan Management System, Android intern work, and DSA." },
      { id: "python", name: "Python", category: "programming", usage: "FastAPI orchestration, OCR extraction, and local AI workflows in SARA AI." },
      { id: "cpp", name: "C++", category: "programming", usage: "Core language for data structures, algorithms, and coding contests." },
      { id: "dart", name: "Dart", category: "programming", usage: "Cross-platform mobile development for Smart Waste Management and Credenz'26." },
      { id: "javascript", name: "JavaScript", category: "programming", usage: "Interactive web development and frontend engineering." },
      { id: "sql", name: "SQL", category: "programming", usage: "Relational querying, joins, and schema design across backend apps." },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    items: [
      { id: "spring-boot", name: "Spring Boot", category: "backend", usage: "Core workflow, security, and report backend in Loan Management System." },
      { id: "node", name: "Node.js", category: "backend", usage: "Server-side JavaScript APIs and lightweight backend tooling." },
      { id: "fastapi", name: "FastAPI", category: "backend", usage: "High-speed Python microservices for SARA AI and document OCR." },
      { id: "rest", name: "REST APIs", category: "backend", usage: "Structured resource contracts across polyglot backends and Credenz'26." },
      { id: "jwt", name: "JWT", category: "backend", usage: "Role-based authentication for customer and admin loan endpoints." },
      { id: "hibernate", name: "Hibernate / JPA", category: "backend", usage: "ORM layer mapping Java domain models to relational tables." },
    ],
  },
  {
    id: "frontend-mobile",
    title: "Frontend & Mobile Development",
    items: [
      { id: "react", name: "React.js", category: "frontend-mobile", usage: "Component-based web interfaces including this portfolio." },
      { id: "html", name: "HTML", category: "frontend-mobile", usage: "Semantic, accessible markup for responsive web pages." },
      { id: "css", name: "CSS", category: "frontend-mobile", usage: "Modern layout, theming, and responsive design systems." },
      { id: "flutter", name: "Flutter", category: "frontend-mobile", usage: "Built Smart Waste Management and contributed to the Credenz'26 app." },
      { id: "android", name: "Android", category: "frontend-mobile", usage: "Native Android module development during iGAP internship." },
      { id: "xml", name: "Java XML", category: "frontend-mobile", usage: "Structured UI layouts for native Android applications." },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    items: [
      { id: "postgresql", name: "PostgreSQL", category: "databases", usage: "Transactional relational storage for AI-Powered Loan Management System." },
      { id: "mysql", name: "MySQL", category: "databases", usage: "Relational data modeling for web applications and coursework." },
      { id: "firebase", name: "Firebase", category: "databases", usage: "Auth, Firestore, and Realtime DB in Smart Waste Management & internship." },
      { id: "qdrant", name: "Qdrant", category: "databases", usage: "Vector database powering bge-m3 semantic RAG search in SARA AI." },
      { id: "mongodb", name: "MongoDB", category: "databases", usage: "Flexible document storage for JSON-first application data." },
    ],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    items: [
      { id: "scikit", name: "Scikit-learn", category: "ai-ml", usage: "Repayment risk prediction model in the Loan Management System." },
      { id: "xgboost", name: "XGBoost", category: "ai-ml", usage: "Gradient boosting for structured tabular classification tasks." },
      { id: "ollama", name: "Ollama", category: "ai-ml", usage: "Self-hosted Qwen 2.5 local LLM serving inside SARA AI." },
      { id: "rag", name: "RAG", category: "ai-ml", usage: "Private document retrieval achieving 80% Hit@3 on 50 queries." },
      { id: "llm", name: "LLM", category: "ai-ml", usage: "Model routing, tool execution, and agentic orchestration." },
    ],
  },
  {
    id: "tools",
    title: "Developer Tools",
    items: [
      { id: "git", name: "Git", category: "tools", usage: "Branching, clean commit workflows, and team version control." },
      { id: "github", name: "GitHub", category: "tools", usage: "Open repository hosting, collaboration, and code tracking." },
      { id: "docker", name: "Docker", category: "tools", usage: "Network-isolated code-execution sandboxes inside SARA AI." },
      { id: "postman", name: "Postman", category: "tools", usage: "Endpoint verification, JWT auth testing, and API debugging." },
      { id: "vscode", name: "VS Code", category: "tools", usage: "Primary editor for Python, React, TypeScript, and Flutter." },
      { id: "intellij", name: "IntelliJ IDEA", category: "tools", usage: "Java and Spring Boot development, debugging, and refactoring." },
    ],
  },
];
