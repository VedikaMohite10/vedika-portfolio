import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, Maximize2, X } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { BrandIcon } from "./BrandIcon";
import { Reveal, SectionHeader } from "./Reveal";
import { Project, ProjectCategory, projects } from "../data/content";

const categories: ProjectCategory[] = ["All", "AI & Backend", "Mobile"];

function ArchitectureFlow({ steps }: { steps: Project["architecture"] }) {
  return (
    <div className="rounded-xl border border-line bg-bg-secondary/80 p-5 sm:p-6">
      <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-soft">
        System Architecture
      </p>
      <ol className="space-y-3.5">
        {steps.map((step, i) => (
          <li key={step.label} className="relative flex items-start gap-3.5">
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border border-line bg-surface text-[11px] font-semibold tabular-nums text-accent">
              {i + 1}
            </span>
            {i < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute bottom-[-14px] left-[11.5px] top-7 w-px bg-line"
              />
            )}
            <div className="min-w-0">
              <p className="text-[14px] font-semibold text-ink">{step.label}</p>
              <p className="text-[13px] leading-snug text-muted">{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function DesktopScreenshotVisual({
  visual,
  onEnlarge,
}: {
  visual: NonNullable<Project["visual"]>;
  onEnlarge: (v: NonNullable<Project["visual"]>) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onEnlarge(visual)}
      aria-label={`Enlarge screenshot: ${visual.alt}`}
      className="group relative block w-full overflow-hidden rounded-xl border border-line-strong bg-[#0a0d16] text-left shadow-elevated transition-all duration-200 hover:border-accent/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {/* Subtle Desktop Browser / App Window Chrome */}
      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#101420] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </div>
        {visual.frameLabel && (
          <span className="truncate rounded-md border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
            {visual.frameLabel}
          </span>
        )}
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md text-slate-400 transition-colors group-hover:bg-white/10 group-hover:text-white">
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>

      {/* Exact Screenshot — Original Aspect Ratio Preserved */}
      <div className="relative bg-[#090b12]">
        <img
          src={visual.src}
          alt={visual.alt}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
        />
      </div>
    </button>
  );
}

function PhoneScreenshotVisual({
  visual,
  compact = false,
  onEnlarge,
}: {
  visual: NonNullable<Project["visual"]>;
  compact?: boolean;
  onEnlarge: (v: NonNullable<Project["visual"]>) => void;
}) {
  return (
    <div className="flex items-center justify-center rounded-xl border border-line bg-bg-secondary/80 px-6 py-7">
      <button
        type="button"
        onClick={() => onEnlarge(visual)}
        aria-label={`Enlarge screenshot: ${visual.alt}`}
        className={`group relative w-full rounded-[2rem] border-[3px] border-line-strong bg-[#0a0d16] p-2 shadow-elevated transition-all duration-200 hover:border-accent/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
          compact ? "max-w-[205px]" : "max-w-[220px] sm:max-w-[235px]"
        }`}
      >
        <div className="relative overflow-hidden rounded-[1.5rem] bg-[#090b12]">
          <img
            src={visual.src}
            alt={visual.alt}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full object-contain"
          />
          <span
            aria-hidden="true"
            className="absolute right-2.5 top-2.5 grid h-7 w-7 place-items-center rounded-lg border border-white/15 bg-black/60 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </div>
      </button>
    </div>
  );
}

function ProjectShowcase({
  project,
  index,
  onSelect,
  onEnlarge,
}: {
  project: Project;
  index: number;
  onSelect: (p: Project) => void;
  onEnlarge: (v: NonNullable<Project["visual"]>) => void;
}) {
  // Alternate visual side on desktop for balanced editorial rhythm
  const flipDesktop = index % 2 === 1;
  const isDesktopShot = project.visual?.kind === "desktop-screenshot";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className={`surface-card surface-card-interactive grid gap-8 rounded-2xl p-6 sm:p-9 lg:items-center lg:gap-10 ${
        isDesktopShot
          ? flipDesktop
            ? "lg:grid-cols-[1.12fr_0.88fr]"
            : "lg:grid-cols-[0.88fr_1.12fr]"
          : "lg:grid-cols-[1.15fr_0.85fr]"
      }`}
    >
      {/* Text / Details Column */}
      <div className={`min-w-0 ${flipDesktop ? "lg:order-2" : "lg:order-1"}`}>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-[12px] font-semibold tabular-nums text-soft">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span aria-hidden="true" className="h-3 w-px bg-line-strong" />
          <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-accent">
            {project.featured ? `Featured · ${project.category}` : project.category}
          </span>
        </div>

        <h3 className="type-project-title mt-3 text-ink sm:text-[1.85rem]">
          {project.name}
        </h3>
        <p className="mt-1 text-[15px] font-medium text-muted">
          {project.roleSummary}
        </p>

        <p className="mt-4 text-[15.5px] leading-relaxed text-ink/90">
          {project.problem}
        </p>
        <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
          {project.solution}
        </p>

        {project.outcomes && project.outcomes.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2.5">
            {project.outcomes.map((outcome) => (
              <span
                key={outcome}
                className="inline-flex items-center gap-1.5 rounded-lg border border-accent/30 bg-accent-soft px-3 py-1.5 text-[13px] font-medium text-accent"
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {outcome}
              </span>
            ))}
          </div>
        )}

        {/* Authentic Tech Stack */}
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-muted"
            >
              <BrandIcon id={t} className="h-4 w-4" />
              {t}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-line pt-6">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="btn-primary group min-h-[44px] rounded-xl px-5 text-[14px] font-semibold sm:h-10 sm:min-h-[40px]"
          >
            View Details
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>

          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary min-h-[44px] rounded-xl px-4 text-[14px] font-semibold sm:h-10 sm:min-h-[40px]"
          >
            <FaGithub className="h-4 w-4" aria-hidden="true" />
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 text-[14px] font-medium text-accent transition-opacity hover:opacity-80"
            >
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Visual Column — Authentic App Screenshots (Click to Enlarge) */}
      <div className={`min-w-0 ${flipDesktop ? "lg:order-1" : "lg:order-2"}`}>
        {project.visual?.kind === "desktop-screenshot" ? (
          <DesktopScreenshotVisual visual={project.visual} onEnlarge={onEnlarge} />
        ) : project.visual?.kind === "phone-screenshot" ? (
          <PhoneScreenshotVisual visual={project.visual} onEnlarge={onEnlarge} />
        ) : (
          <ArchitectureFlow steps={project.architecture} />
        )}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const [lightbox, setLightbox] = useState<NonNullable<Project["visual"]> | null>(null);

  const visible =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightbox) {
          setLightbox(null);
        } else {
          setSelected(null);
        }
      }
    };
    if (selected || lightbox) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected, lightbox]);

  return (
    <section
      id="projects"
      className="relative border-t border-line/60 bg-bg-secondary/40 px-6 py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            kicker="Selected Work"
            title="Featured Projects"
            description="Real application interfaces and backend APIs across self-hosted AI, Spring Boot, and Flutter. Click any screenshot to enlarge."
          />

          {/* Simple Underline Filter Tabs */}
          <Reveal className="mb-12 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line md:mb-[3.25rem]">
            {categories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative pb-3 text-[15px] font-medium transition-colors ${
                    active ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {cat}
                  {active && (
                    <motion.span
                      layoutId="projects-filter-underline"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 -bottom-px h-[2px] bg-accent"
                    />
                  )}
                </button>
              );
            })}
          </Reveal>
        </div>

        {/* Single-Column Vertically Stacked Full-Width Showcases */}
        <div className="space-y-8">
          <AnimatePresence mode="popLayout">
            {visible.map((project, idx) => (
              <ProjectShowcase
                key={project.id}
                project={project}
                index={idx}
                onSelect={setSelected}
                onEnlarge={setLightbox}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Technical Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-line bg-surface p-6 text-ink shadow-elevated sm:p-9"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close case study"
                className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-lg border border-line bg-bg-secondary text-muted transition-colors hover:border-line-strong hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                Case Study · {selected.category}
              </p>
              <h3
                id="case-study-title"
                className="type-section-heading mt-2 pr-10 text-ink sm:text-[2.1rem]"
              >
                {selected.name}
              </h3>
              <p className="mt-1 text-[15px] text-muted">{selected.roleSummary}</p>

              {/* Problem & Solution */}
              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-bg-secondary/70 p-4">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-soft">
                    Problem Statement
                  </h4>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink/90">
                    {selected.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-line bg-bg-secondary/70 p-4">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-soft">
                    System Overview
                  </h4>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink/90">
                    {selected.solution}
                  </p>
                </div>
              </div>

              {/* Engineering Contributions */}
              <div className="mt-7">
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-soft">
                  Engineering Contributions
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selected.contribution.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[15px] leading-relaxed text-ink/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Authentic Screenshot + Architecture Diagram */}
              {selected.visual?.kind === "phone-screenshot" ? (
                <div className="mt-7 grid items-center gap-5 sm:grid-cols-[auto_1fr]">
                  <PhoneScreenshotVisual
                    visual={selected.visual}
                    compact
                    onEnlarge={setLightbox}
                  />
                  <ArchitectureFlow steps={selected.architecture} />
                </div>
              ) : selected.visual?.kind === "desktop-screenshot" ? (
                <div className="mt-7 space-y-5">
                  <DesktopScreenshotVisual
                    visual={selected.visual}
                    onEnlarge={setLightbox}
                  />
                  <ArchitectureFlow steps={selected.architecture} />
                </div>
              ) : (
                <div className="mt-7">
                  <ArchitectureFlow steps={selected.architecture} />
                </div>
              )}

              {/* Verified Outcomes */}
              {selected.outcomes && selected.outcomes.length > 0 && (
                <div className="mt-7">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-soft">
                    Verified Outcomes
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {selected.outcomes.map((outcome) => (
                      <span
                        key={outcome}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-accent/30 bg-accent-soft px-3.5 py-2 text-[14px] font-medium text-accent"
                      >
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        {outcome}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Technologies */}
              <div className="mt-7">
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-soft">
                  Technologies Used
                </h4>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {selected.tech.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-2 rounded-lg border border-line bg-bg-secondary px-3 py-1.5 text-[13px] font-medium text-ink"
                    >
                      <BrandIcon id={t} className="h-4 w-4" />
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
                <a
                  href={selected.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary h-11 rounded-xl px-5 text-[14px] font-semibold"
                >
                  <FaGithub className="h-4 w-4" aria-hidden="true" />
                  View Source on GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="btn-secondary h-11 rounded-xl px-5 text-[14px] font-medium"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Screenshot Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.alt}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close enlarged screenshot"
              className="fixed right-5 top-5 z-[101] grid h-10 w-10 place-items-center rounded-xl border border-white/20 bg-[#10141f] text-white transition-colors hover:border-white/45 hover:bg-[#1a2030]"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.img
              key={lightbox.src}
              src={lightbox.src}
              alt={lightbox.alt}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[94vw] rounded-xl border border-white/15 object-contain shadow-2xl"
            />

            <p className="mt-4 max-w-2xl text-center text-[13px] text-slate-300">
              {lightbox.alt}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
