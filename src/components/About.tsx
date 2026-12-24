import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { Reveal, SectionHeading } from "./Reveal";
import {
  BriefcaseIcon,
  CalendarIcon,
  CapIcon,
  ExternalLinkIcon,
  SparkIcon,
  TrophyIcon,
} from "./Icons";
import { timelineEntries } from "../data/content";

export default function About() {
  const [openId, setOpenId] = useState<string>(timelineEntries[0].id);
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 78%", "end 60%"],
  });

  return (
    <section id="journey" className="relative px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Background"
          title="Education &"
          highlight="Experience"
          subtitle="Select any milestone to view key details."
        />

        <div ref={trackRef} className="relative pl-9 sm:pl-14">
          {/* Base vertical line */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-3 top-4 w-[1.5px] rounded-full bg-line sm:left-5"
          />
          {/* Scroll-triggered gradient line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: scrollYProgress }}
            className="absolute bottom-4 left-3 top-4 w-[1.5px] origin-top rounded-full bg-gradient-to-b from-indigo-brand via-violet-soft to-cyan-glow sm:left-5"
          />

          <div className="space-y-4">
            {timelineEntries.map((entry, idx) => {
              const isOpen = openId === entry.id;
              const isCyan = entry.kind === "community" || entry.kind === "internship";
              const Icon =
                entry.kind === "internship"
                  ? BriefcaseIcon
                  : entry.kind === "community"
                  ? SparkIcon
                  : entry.kind === "diploma"
                  ? TrophyIcon
                  : CapIcon;

              return (
                <Reveal key={entry.id} delay={idx * 0.06} className="relative">
                  {/* Timeline node */}
                  <button
                    type="button"
                    aria-label={`Select ${entry.title}`}
                    onClick={() => setOpenId(isOpen ? "" : entry.id)}
                    className={`absolute -left-[2rem] top-6 grid h-4 w-4 place-items-center rounded-full border-2 bg-bg transition-all duration-300 sm:-left-[2.95rem] ${
                      isOpen
                        ? isCyan
                          ? "scale-110 border-cyan-glow shadow-[0_0_12px_rgba(96,165,250,0.6)]"
                          : "scale-110 border-violet-soft shadow-[0_0_12px_rgba(168,85,247,0.65)]"
                        : "border-line hover:border-violet-glow"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        isOpen
                          ? isCyan
                            ? "bg-cyan-glow"
                            : "bg-violet-soft"
                          : "bg-soft/40"
                      }`}
                    />
                  </button>

                  {/* Interactive Timeline Card */}
                  <div
                    className={`glass-card overflow-hidden rounded-2xl transition-all duration-300 ${
                      isOpen ? "border-violet-glow/40" : ""
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? "" : entry.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start gap-4 p-5 text-left sm:p-6"
                    >
                      <span
                        className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border transition-colors ${
                          isCyan
                            ? "border-cyan-glow/30 bg-cyan-glow/10 text-cyan-glow"
                            : "border-violet-glow/30 bg-violet-glow/15 text-violet-bright"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-display text-lg font-bold text-ink">
                            {entry.title}
                          </h3>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg-elevated/70 px-2.5 py-0.5 text-[11px] font-medium text-muted">
                            <CalendarIcon className="h-3 w-3 text-cyan-glow" />
                            {entry.timespan}
                          </span>
                        </div>

                        <div className="mt-1 flex flex-wrap items-center gap-2">
                          <p className="text-sm text-soft">{entry.organization}</p>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                              isCyan
                                ? "bg-cyan-glow/10 text-cyan-glow"
                                : "bg-violet-glow/15 text-violet-bright"
                            }`}
                          >
                            {entry.badge}
                          </span>
                        </div>

                        <p className="mt-2.5 text-sm leading-relaxed text-muted">
                          {entry.summary}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`mt-1 shrink-0 text-sm text-soft transition-transform duration-300 ${
                          isOpen ? "rotate-45 text-cyan-glow" : ""
                        }`}
                      >
                        +
                      </span>
                    </button>

                    {/* Expandable Details */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-line/70 px-5 pb-5 pt-4 sm:px-6 sm:pl-[4.75rem]">
                            <ul className="space-y-2">
                              {entry.details.map((detail) => (
                                <li
                                  key={detail}
                                  className="flex items-start gap-2.5 text-sm text-muted"
                                >
                                  <span
                                    className={`mt-2 h-1 w-1 shrink-0 rounded-full ${
                                      isCyan ? "bg-cyan-glow" : "bg-violet-soft"
                                    }`}
                                  />
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                              <div className="flex flex-wrap gap-1.5">
                                {entry.tags?.map((tag) => (
                                  <span
                                    key={tag}
                                    className="rounded-md border border-line bg-bg-elevated/60 px-2.5 py-0.5 font-mono text-[11px] text-soft"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                              {entry.link && (
                                <a
                                  href={entry.link.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-glow transition hover:underline"
                                >
                                  {entry.link.label}
                                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                                </a>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
