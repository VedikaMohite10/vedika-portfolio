import { ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { navLinks, profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg px-6 py-10 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <a
            href="#home"
            className="inline-flex items-center gap-2.5 text-ink"
          >
            <span className="grid h-7 w-7 place-items-center rounded-md border border-line bg-surface font-display text-[12px] font-bold">
              {profile.initials}
            </span>
            <span className="font-display text-[15px] font-semibold">
              {profile.name}
            </span>
          </a>
          <p className="mt-2 text-[13px] text-soft">
            © {new Date().getFullYear()} {profile.name} · Built with React, TypeScript &amp; Tailwind CSS.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-muted">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            <FaGithub className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            title="Back to top"
            className="ml-1 grid h-10 w-10 place-items-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-accent/60 hover:text-accent"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
