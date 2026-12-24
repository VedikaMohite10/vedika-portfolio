import { ArrowUpIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";
import { navLinks, profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg-elevated/50 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row lg:px-8">
        <div className="flex flex-col items-center gap-1.5 sm:items-start">
          <a
            href="#home"
            className="font-display text-xl font-extrabold text-gradient-accent"
          >
            {profile.initials}{" "}
            <span className="text-sm font-semibold text-ink">{profile.name}</span>
          </a>
          <p className="text-xs text-soft">
            © {new Date().getFullYear()} {profile.name} · Built with React, TypeScript &amp; Framer Motion.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-muted">
          {navLinks.slice(0, 5).map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="transition hover:text-cyan-glow"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-muted transition hover:border-violet-glow/50 hover:text-ink"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-muted transition hover:border-cyan-glow/50 hover:text-ink"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          )}
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-muted transition hover:border-cyan-glow/50 hover:text-ink"
          >
            <MailIcon className="h-4 w-4" />
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            title="Back to top"
            className="grid h-9 w-9 place-items-center rounded-lg border border-cyan-glow/35 bg-cyan-glow/10 text-cyan-glow transition hover:-translate-y-0.5 hover:bg-cyan-glow/20"
          >
            <ArrowUpIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

