import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { ArrowUpRight, Briefcase, GraduationCap, Users } from "lucide-react";
import { Reveal, SectionHeader } from "./Reveal";
import { journeyEntries } from "../data/content";

export default function About() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 65%"],
  });

  return (
    <section
      id="journey"
      className="relative border-t border-line/60 bg-bg-secondary/40 px-6 py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          kicker="Journey"
          title="Education & Experience"
          description="Academic foundation, student leadership, and hands-on industry experience — all visible at a glance."
        />

        <div ref={timelineRef} className="relative">
          {/* Vertical track line (left on mobile, aligned after date column on desktop) */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-px bg-line md:left-[196px]"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: scrollYProgress }}
            className="absolute bottom-2 left-[11px] top-2 w-px origin-top bg-accent md:left-[196px]"
          />

          <ol className="space-y-10 md:space-y-12">
            {journeyEntries.map((entry, idx) => {
              const Icon =
                entry.kind === "experience"
                  ? Briefcase
                  : entry.kind === "community"
                  ? Users
                  : GraduationCap;

              return (
                <Reveal key={entry.id} delay={idx * 0.05} className="relative">
                  <li className="grid gap-3 pl-9 md:grid-cols-[172px_1fr] md:gap-12 md:pl-0">
                    {/* Date Column */}
                    <div className="flex flex-wrap items-center gap-2 md:flex-col md:items-end md:pt-1 md:text-right">
                      <span className="text-[14px] font-medium tabular-nums text-muted md:text-[15px]">
                        {entry.timespan}
                      </span>
                      {entry.highlightMetric && (
                        <span
                          className={`text-[13px] font-semibold ${
                            entry.id === "diploma" ? "text-gold" : "text-accent"
                          }`}
                        >
                          {entry.highlightMetric}
                        </span>
                      )}
                    </div>

                    {/* Timeline Marker Node */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-1 grid h-[23px] w-[23px] place-items-center rounded-full border border-line-strong bg-bg text-muted md:left-[185px] ${
                        entry.id === "diploma" ? "border-gold/50 text-gold" : ""
                      }`}
                    >
                      <Icon className="h-3 w-3" />
                    </span>

                    {/* Open Editorial Content Block */}
                    <article className="surface-card rounded-2xl p-6 sm:p-7">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="type-card-heading text-ink">{entry.title}</h3>
                        {entry.link && (
                          <a
                            href={entry.link.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[14px] font-medium text-accent transition-opacity hover:opacity-80"
                          >
                            {entry.link.label}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>

                      <p className="mt-1 text-[15px] font-medium text-muted">
                        {entry.institution}
                        {entry.location ? ` · ${entry.location}` : ""}
                      </p>

                      <p className="mt-3 text-[15px] leading-relaxed text-muted sm:text-[16px]">
                        {entry.summary}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-line pt-4">
                        {entry.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-[15px] leading-relaxed text-ink/90"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-accent"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
