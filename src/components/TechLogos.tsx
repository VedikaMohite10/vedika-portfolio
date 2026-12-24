// Clean, recognizable crisp SVG emblems for every technology in the stack.
// Keeps zero external network/CDN dependencies so logos load instantaneously.

interface LogoProps {
  id: string;
  className?: string;
}

export function TechLogo({ id, className = "h-6 w-6" }: LogoProps) {
  switch (id) {
    case "java":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 3c1.5 1.5-1.5 2.5 0 4M13 2c1.5 1.5-1.5 2.8 0 4.5" stroke="#f89820" />
          <path d="M5 10h11v4a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5v-4Z" stroke="#60a5fa" fill="rgba(96,165,250,0.12)" />
          <path d="M16 11h1.5a2.2 2.2 0 0 1 0 4.4H16" stroke="#60a5fa" />
          <path d="M4 21h13" stroke="#f89820" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M11.9 3c-4.3 0-4 1.9-4 1.9v2h4.2v.6H6.2S3 7.1 3 11.4s2.8 4.1 2.8 4.1h1.7v-2s-.1-2.8 2.8-2.8h4.8s2.7 0 2.7-2.6V5.6S18.2 3 11.9 3Zm-2.2 1.6a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z" fill="#3b82f6" />
          <path d="M12.1 21c4.3 0 4-1.9 4-1.9v-2h-4.2v-.6h5.9S21 16.9 21 12.6s-2.8-4.1-2.8-4.1h-1.7v2s.1 2.8-2.8 2.8H8.9s-2.7 0-2.7 2.6v2.5S5.8 21 12.1 21Zm2.2-1.6a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" fill="#facc15" />
        </svg>
      );
    case "cpp":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <polygon points="12 2.5 20.5 7.2 20.5 16.8 12 21.5 3.5 16.8 3.5 7.2" fill="rgba(101,154,210,0.2)" stroke="#659ad2" strokeWidth="1.6" />
          <text x="12" y="14.2" textAnchor="middle" fill="#e2e8f0" fontSize="6.6" fontWeight="700" fontFamily="JetBrains Mono, monospace">C++</text>
        </svg>
      );
    case "dart":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M6.5 6.5 13 3l7.5 7.5-3.5 9-9-1.5L3 13l3.5-6.5Z" fill="rgba(0,180,171,0.22)" stroke="#00d2c8" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M6.5 6.5 16.5 16.5M13 3l3.5 13.5" stroke="#38bdf8" strokeWidth="1.4" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#f7df1e" />
          <text x="16.5" y="18.2" textAnchor="end" fill="#0f172a" fontSize="9.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">JS</text>
        </svg>
      );
    case "sql":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#a78bfa" strokeWidth="1.7">
          <ellipse cx="12" cy="6" rx="7.5" ry="2.8" fill="rgba(167,139,250,0.16)" />
          <path d="M4.5 6v12c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8V6" />
          <path d="M4.5 12c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8" />
        </svg>
      );
    case "spring-boot":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 2.5 20.5 7.2v9.6L12 21.5 3.5 16.8V7.2Z" fill="rgba(109,179,63,0.16)" stroke="#6db33f" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="3.2" stroke="#86efac" strokeWidth="1.8" />
          <path d="M12 6.8v2.2" stroke="#86efac" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case "node":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <polygon points="12 2.5 20 7 20 17 12 21.5 4 17 4 7" fill="rgba(95,160,78,0.18)" stroke="#68b357" strokeWidth="1.7" />
          <text x="12" y="14.2" textAnchor="middle" fill="#86efac" fontSize="6.4" fontWeight="700" fontFamily="JetBrains Mono, monospace">JS</text>
        </svg>
      );
    case "fastapi":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="9.2" fill="rgba(0,150,136,0.2)" stroke="#14b8a6" strokeWidth="1.6" />
          <path d="M13 6 8.2 13h3.6l-.8 5 4.8-7h-3.6L13 6Z" fill="#2dd4bf" />
        </svg>
      );
    case "rest":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#38bdf8" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="12" r="2.6" fill="rgba(56,189,248,0.2)" />
          <circle cx="18" cy="6.5" r="2.6" fill="rgba(168,85,247,0.2)" stroke="#c084fc" />
          <circle cx="18" cy="17.5" r="2.6" fill="rgba(56,189,248,0.2)" />
          <path d="M8.5 11 15.5 7.6M8.5 13l7 3.4" />
        </svg>
      );
    case "jwt":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" strokeWidth="2.1" strokeLinecap="round">
          <path d="M12 3.5v5.5M12 15v5.5" stroke="#e2e8f0" />
          <path d="m4.8 7.8 4.8 2.8M14.4 13.4l4.8 2.8" stroke="#ec4899" />
          <path d="m19.2 7.8-4.8 2.8M9.6 13.4l-4.8 2.8" stroke="#38bdf8" />
        </svg>
      );
    case "hibernate":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M7 3h6l3.5 6H10.5L7 3Z" fill="#bcae79" opacity="0.9" />
          <path d="M17 21h-6l-3.5-6h6l3.5 6Z" fill="#bcae79" opacity="0.7" />
          <path d="m10.5 9-3 6L4 9l3.5-6 3 6Z" fill="#7c7356" />
          <path d="m13.5 15 3-6 3.5 6-3.5 6-3-6Z" fill="#7c7356" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#61dafb" strokeWidth="1.5">
          <circle cx="12" cy="12" r="2" fill="#61dafb" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case "html":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" fill="rgba(227,79,38,0.2)" stroke="#e34f26" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8 8h8l-.4 3.5H8.5l.3 3.2L12 15.8l3.2-1.1.2-1.7" stroke="#fb923c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "css":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8 8h8l-.6 3.5h-6.6l.3 3.1 2.9 1 2.9-1 .4-3.1" stroke="#7dd3fc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "flutter":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M14.5 3 5.5 12l2.8 2.8L20 3h-5.5Z" fill="#54c5f8" />
          <path d="M14.5 11.5 9.8 16.2 14.5 21H20l-4.7-4.8L20 11.5h-5.5Z" fill="#027dfd" />
        </svg>
      );
    case "android":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#3ddc84" strokeWidth="1.6" strokeLinecap="round">
          <path d="M5.5 14a6.5 6.5 0 0 1 13 0v2.5a1.5 1.5 0 0 1-1.5 1.5H7a1.5 1.5 0 0 1-1.5-1.5V14Z" fill="rgba(61,220,132,0.18)" />
          <path d="m8 6.5 1.4 2M16 6.5l-1.4 2" />
          <circle cx="9.6" cy="12.6" r="0.8" fill="#3ddc84" stroke="none" />
          <circle cx="14.4" cy="12.6" r="0.8" fill="#3ddc84" stroke="none" />
        </svg>
      );
    case "xml":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#fb923c" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="m8 7-5 5 5 5" />
          <path d="m16 7 5 5-5 5" />
          <path d="m13.5 5-3 14" stroke="#facc15" />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 3c4.7 0 8 3 8 7.5 0 3.7-2 6.8-4.5 7.4-.6 1.8-1.4 3.1-2.5 3.1-1.3 0-1.5-1.7-1.5-3H9c-3 0-5-2.6-5-7.5C4 6 7.3 3 12 3Z" fill="rgba(65,105,225,0.22)" stroke="#60a5fa" strokeWidth="1.5" />
          <circle cx="9.5" cy="9.5" r="0.9" fill="#e2e8f0" />
          <circle cx="14.5" cy="9.5" r="0.9" fill="#e2e8f0" />
          <path d="M12 10.5v5.5" stroke="#93c5fd" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 16c2.5-6.5 6.5-10 11.5-10 1.8 0 3.2.5 4.5 1.4-2.5 1-3.8 2.6-4.5 5-1.5-.8-3.2-.6-4.5.8" stroke="#38bdf8" />
          <path d="M5 17.5h14" stroke="#fb923c" />
          <circle cx="14.2" cy="8.7" r="0.8" fill="#fb923c" stroke="none" />
        </svg>
      );
    case "firebase":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M6 17.5 8.5 4l3.6 6.8L16.5 6l2 11.5L12 21l-6-3.5Z" fill="rgba(255,202,40,0.22)" stroke="#facc15" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M6 17.5 16.5 6" stroke="#f97316" strokeWidth="1.4" />
        </svg>
      );
    case "qdrant":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <polygon points="12 2.5 20.5 7.2 20.5 16.8 12 21.5 3.5 16.8 3.5 7.2" fill="rgba(220,38,38,0.2)" stroke="#f87171" strokeWidth="1.6" />
          <polygon points="12 7.5 16 9.8 16 14.2 12 16.5 8 14.2 8 9.8" fill="#ef4444" opacity="0.85" />
          <path d="m14.8 15 3.2 2.8" stroke="#fca5a5" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 2.5C8 6.8 6.5 10.6 6.5 13.7c0 3.3 2.3 5.8 5.1 6.7l.4 1.6.4-1.6c2.8-.9 5.1-3.4 5.1-6.7 0-3.1-1.5-6.9-5.5-11.2Z" fill="rgba(71,162,72,0.25)" stroke="#4ade80" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 7.5v12.5" stroke="#bbf7d0" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case "scikit":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="9" cy="14" r="5" fill="rgba(59,130,246,0.2)" stroke="#60a5fa" strokeWidth="1.6" />
          <circle cx="15.5" cy="9.5" r="4.5" fill="rgba(247,147,30,0.22)" stroke="#fb923c" strokeWidth="1.6" />
        </svg>
      );
    case "xgboost":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 17 9 11l4 3 6-8" stroke="#22d3ee" />
          <path d="M15 6h4v4" stroke="#a855f7" />
          <circle cx="9" cy="11" r="1.4" fill="#22d3ee" stroke="none" />
          <circle cx="13" cy="14" r="1.4" fill="#c084fc" stroke="none" />
        </svg>
      );
    case "ollama":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#e2e8f0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8.5 7.5V4.5a1.5 1.5 0 0 1 3 0v2M12.5 6.5v-2a1.5 1.5 0 0 1 3 0v3" />
          <rect x="6" y="7.5" width="12" height="12.5" rx="5.5" fill="rgba(226,232,240,0.12)" />
          <circle cx="10" cy="12.5" r="0.9" fill="#e2e8f0" stroke="none" />
          <circle cx="14" cy="12.5" r="0.9" fill="#e2e8f0" stroke="none" />
          <path d="M10.5 16c.8.6 2.2.6 3 0" />
        </svg>
      );
    case "rag":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="7" height="10" rx="1.5" stroke="#c084fc" fill="rgba(192,132,252,0.15)" />
          <circle cx="17" cy="8" r="3" stroke="#22d3ee" fill="rgba(34,211,238,0.15)" />
          <rect x="13" y="14" width="8" height="6" rx="1.5" stroke="#818cf8" fill="rgba(129,140,248,0.15)" />
          <path d="M10 8h4M17 11v3" stroke="#94a3b8" />
        </svg>
      );
    case "llm":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3 14.3 9.2 20.5 11.5l-6.2 2.3L12 20l-2.3-6.2L3.5 11.5l6.2-2.3Z" fill="rgba(129,140,248,0.22)" stroke="#a78bfa" strokeWidth="1.6" />
          <circle cx="19" cy="5.5" r="1.2" fill="#22d3ee" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="5" y="5" width="14" height="14" rx="2.5" transform="rotate(45 12 12)" fill="rgba(240,80,50,0.2)" stroke="#f05032" strokeWidth="1.5" />
          <circle cx="12" cy="8.5" r="1.3" fill="#fca5a5" />
          <circle cx="12" cy="15.5" r="1.3" fill="#fca5a5" />
          <circle cx="15.2" cy="11.8" r="1.3" fill="#fca5a5" />
          <path d="M12 9.8v4.4M12 9.8l2.2 1.2" stroke="#fca5a5" strokeWidth="1.3" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#e2e8f0">
          <path d="M12 .8C5.8.8.8 5.8.8 12c0 4.9 3.2 9.1 7.6 10.6.56.1.76-.24.76-.54v-2c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.02-.7.08-.68.08-.68 1.12.08 1.72 1.16 1.72 1.16 1 1.7 2.62 1.22 3.26.92.1-.72.38-1.22.7-1.5-2.48-.28-5.08-1.24-5.08-5.5 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.1-2.96 0 0 .94-.3 3.1 1.14a10.7 10.7 0 0 1 5.64 0c2.14-1.44 3.08-1.14 3.08-1.14.62 1.54.24 2.68.12 2.96.72.78 1.14 1.78 1.14 3 0 4.28-2.6 5.22-5.1 5.5.4.34.76 1.02.76 2.06v3.06c0 .3.2.64.78.54A11.2 11.2 0 0 0 23.2 12C23.2 5.8 18.2.8 12 .8Z" />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M3 13h15.5c.8-1 1.8-1.2 2.5-.8-.5 1.8-1.2 2.8-2.2 3.6-1.6 2-4.2 3-7.6 3-4.6 0-7.7-2.2-8.2-5.8Z" fill="rgba(36,150,237,0.22)" />
          <path d="M6 10h2.5v2.5H6zM9 10h2.5v2.5H9zM12 10h2.5v2.5H12zM9 7h2.5v2.5H9zM12 7h2.5v2.5H12z" fill="rgba(56,189,248,0.25)" />
        </svg>
      );
    case "postman":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="9.2" fill="rgba(255,108,55,0.2)" stroke="#ff6c37" strokeWidth="1.6" />
          <path d="m16.2 7.8-6.4 3.4 2.4 2.4 4-5.8Z" fill="#fb923c" />
          <path d="m12.2 13.6-2.4 2.4" stroke="#fdba74" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "vscode":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M17.2 3.5 21 5.4v13.2l-3.8 1.9L7.6 12l9.6-8.5Z" fill="rgba(0,122,204,0.26)" stroke="#38bdf8" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M17.2 3.5 4.2 15.8l-1.4-1.3L10 8l7.2 12.5" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "intellij":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="3" y="3" width="18" height="18" rx="3.5" fill="#0f172a" stroke="#fe315d" strokeWidth="1.6" />
          <text x="6.5" y="13.2" fill="#f8fafc" fontSize="8.2" fontWeight="800" fontFamily="Space Grotesk, sans-serif">IJ</text>
          <path d="M6.5 16.8h6.2" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="7" />
        </svg>
      );
  }
}

