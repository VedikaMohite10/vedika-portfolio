import { MouseEvent, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, SectionHeading } from "./Reveal";
import {
  ArrowRightIcon,
  CheckIcon,
  CloseIcon,
  CpuIcon,
  ExternalLinkIcon,
  GitHubIcon,
  PhoneIcon,
  ServerIcon,
} from "./Icons";
import { Project, ProjectCategory, projects } from "../data/content";

const categories: ProjectCategory[] = ["All", "AI & Backend", "Mobile"];

function getProjectIcon(id: string) {
  if (id === "sara-ai") return CpuIcon;
  if (id === "smart-waste") return PhoneIcon;
  return ServerIcon;
}

function ProjectCard({
  project,
  onSelect,
  index,
}: {
  project: Project;
  onSelect: (p: Project) => void;
  index: number;
}) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const Icon = getProjectIcon(project.id);
  const isCyan = project.category === "Mobile";

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className="glass-card group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 sm:p-7"
    >
      {/* Interactive pointer spotlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(139, 92, 246, 0.16), transparent 65%)`,
        }}
      />

      {/* Top accent line */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r ${
          isCyan
            ? "from-cyan-glow via-teal-300 to-indigo-brand"
            : "from-indigo-brand via-violet-soft to-cyan-glow"
        } opacity-75 transition-opacity group-hover:opacity-100`}
      />

      <div className="relative z-10 flex h-full flex-col">
        {/* Header row */}
        <div className="flex items-start justify-between gap-4">
          <div
            className={`grid h-12 w-12 place-items-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${
              isCyan
                ? "border-cyan-glow/35 bg-cyan-glow/10 text-cyan-glow"
                : "border-violet-glow/35 bg-violet-glow/15 text-violet-bright"
            }`}
          >
            <Icon className="h-5 w-5" />
          </div>
          <span className="rounded-full border border-line bg-bg-elevated/70 px-3 py-1 text-[11px] font-medium text-muted">
            {project.category}
          </span>
        </div>

        {/* Title & tagline */}
        <h3 className="mt-5 font-display text-xl font-bold leading-snug text-ink transition-colors group-hover:text-violet-bright">
          {project.name}
        </h3>
        <p className="mt-1 text-xs font-medium uppercase tracking-wider text-cyan-glow/90">
          {project.tagline}
        </p>

        <p className="mt-3.5 text-sm leading-relaxed text-muted">{project.summary}</p>

        {/* Key metrics when present */}
        {project.stats && project.stats.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {project.stats.map((stat) => (
              <span
                key={stat}
                className="inline-flex items-center gap-1 rounded-lg border border-cyan-glow/25 bg-cyan-glow/10 px-2.5 py-1 text-[11px] font-medium text-cyan-glow"
              >
                <CheckIcon className="h-3 w-3" />
                {stat}
              </span>
            ))}
          </div>
        )}

        {/* Tech stack pills */}
        <div className="mb-6 mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-line bg-bg-elevated/60 px-2.5 py-1 font-mono text-[11px] text-muted"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Footer CTAs */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-5">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-bright transition hover:text-cyan-glow"
          >
            View Details
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>

          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg-elevated/60 px-3 py-1.5 text-xs font-medium text-ink transition hover:border-cyan-glow/50 hover:text-cyan-glow"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            Code
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    if (selected) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <section id="projects" className="relative px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Portfolio"
          title="Featured"
          highlight="Projects"
          subtitle="Production-minded systems spanning self-hosted AI agents, backend automation, and mobile platforms."
        />

        {/* Animated Category Filter Tabs */}
        <Reveal className="mb-10 flex justify-center">
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-line bg-surface p-1.5 backdrop-blur-md">
            {categories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    active ? "text-white" : "text-muted hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-indigo-brand via-violet-soft to-purple-500 shadow-glow-violet"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                onSelect={setSelected}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#040512]/80 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="dark-surface relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-violet-glow/35 bg-[#0d102b] p-7 text-white shadow-[0_30px_90px_-15px_rgba(0,0,0,0.85)] sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-cyan-glow/50 hover:text-white"
              >
                <CloseIcon className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-glow/30 bg-cyan-glow/10 px-3 py-1 text-xs font-medium text-cyan-glow">
                {selected.category}
              </span>

              <h3
                id="project-modal-title"
                className="mt-4 pr-10 font-display text-2xl font-extrabold text-white sm:text-3xl"
              >
                {selected.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {selected.summary}
              </p>

              {selected.stats && selected.stats.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {selected.stats.map((stat) => (
                    <span
                      key={stat}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-glow/30 bg-cyan-glow/10 px-3 py-1.5 text-xs font-semibold text-cyan-glow"
                    >
                      <CheckIcon className="h-3.5 w-3.5" />
                      {stat}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-violet-bright">
                  Key Architecture &amp; Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selected.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-glow shadow-[0_0_8px_#60a5fa]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selected.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-200"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                <a
                  href={selected.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary-glow inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <GitHubIcon className="h-4 w-4" />
                  View Source on GitHub
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:border-white/35 hover:text-white"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
