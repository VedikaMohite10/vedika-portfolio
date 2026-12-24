import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, SectionHeading } from "./Reveal";
import {
  GlobeIcon,
  LayersIcon,
  UsersIcon,
  ZapIcon,
} from "./Icons";
import { CraftTheme, craftThemes, mindPhases } from "../data/content";

function getCraftIcon(icon: CraftTheme["icon"]) {
  if (icon === "layers") return LayersIcon;
  if (icon === "users") return UsersIcon;
  if (icon === "compass") return GlobeIcon;
  return ZapIcon;
}

export default function EngineeringMind() {
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [activeCraftId, setActiveCraftId] = useState<string>("");

  const currentPhase = mindPhases[phaseIdx];
  const progressPct = (phaseIdx / (mindPhases.length - 1)) * 100;
  const activeCraft = craftThemes.find((t) => t.id === activeCraftId);

  return (
    <section id="mindset" className="relative px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Part 1: Inside My Engineering Mind — 4-Step Animated Workflow */}
        <SectionHeading
          eyebrow="How I Build"
          title="Inside My"
          highlight="Engineering Mind"
          subtitle="Click a step to trace how an idea moves into reliable software."
        />

        <Reveal>
          {/* Horizontal Stepper Workflow Rail */}
          <div className="relative mx-auto max-w-4xl">
            {/* Base connecting line (desktop) */}
            <div
              aria-hidden="true"
              className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-[2px] rounded-full bg-line sm:block"
            />
            {/* Animated progress line */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{ width: `${progressPct * 0.75}%` }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-[12.5%] top-6 hidden h-[2px] rounded-full bg-gradient-to-r from-indigo-brand via-violet-soft to-cyan-glow sm:block"
            />

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-2">
              {mindPhases.map((phase, i) => {
                const isActive = i === phaseIdx;
                const isPassed = i < phaseIdx;

                return (
                  <button
                    key={phase.id}
                    type="button"
                    onClick={() => setPhaseIdx(i)}
                    className="group relative flex flex-col items-center text-center focus:outline-none"
                  >
                    <div
                      className={`relative z-10 grid h-12 w-12 place-items-center rounded-full border-2 font-hero text-sm font-bold transition-all duration-300 ${
                        isActive
                          ? "scale-110 border-cyan-glow bg-gradient-to-br from-indigo-brand to-violet-soft text-white shadow-[0_0_24px_-4px_rgba(96,165,250,0.6)]"
                          : isPassed
                          ? "border-violet-soft bg-violet-glow/20 text-ink"
                          : "border-line bg-bg-elevated text-soft group-hover:border-violet-glow/60 group-hover:text-ink"
                      }`}
                    >
                      {phase.step}
                      {isActive && (
                        <motion.span
                          layoutId="mind-node-ring"
                          className="absolute -inset-2 rounded-full border border-cyan-glow/35"
                          transition={{ type: "spring", stiffness: 280, damping: 24 }}
                        />
                      )}
                    </div>
                    <span
                      className={`mt-3 font-display text-sm font-bold transition-colors ${
                        isActive ? "text-ink" : "text-muted group-hover:text-ink"
                      }`}
                    >
                      {phase.title}
                    </span>
                    <span className="mt-0.5 text-[11px] text-soft">
                      {phase.short}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Focused Phase Detail Canvas */}
          <div className="glass-card relative mt-10 overflow-hidden rounded-3xl p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPhase.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-6 md:grid-cols-[1.25fr_0.75fr] md:items-center"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-cyan-glow">
                    Step {currentPhase.step} · {currentPhase.title}
                  </span>
                  <p className="mt-2.5 text-base leading-relaxed text-ink sm:text-[17px]">
                    {currentPhase.explanation}
                  </p>

                  {/* Animated micro-flow */}
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {currentPhase.flow.map((node, idx) => (
                      <div key={node} className="flex items-center gap-2">
                        <motion.span
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.25, delay: idx * 0.07 }}
                          className="rounded-lg border border-violet-glow/30 bg-violet-glow/10 px-3 py-1 font-mono text-xs text-muted"
                        >
                          {node}
                        </motion.span>
                        {idx < currentPhase.flow.length - 1 && (
                          <span aria-hidden="true" className="text-xs text-cyan-glow/75">
                            →
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Compact Real Project Example */}
                <div className="rounded-2xl border border-line bg-bg-elevated/70 p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-bright">
                    {currentPhase.projectName}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {currentPhase.projectExample}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Part 2: What Drives My Craft — Minimal Icon-Based Interactive Layout */}
        <div className="mt-24">
          <Reveal className="mb-10 text-center">
            <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              What Drives My <span className="text-gradient-brand">Craft</span>
            </h3>
            <p className="mt-2 text-sm text-soft">
              Select a theme to read more.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {craftThemes.map((theme, idx) => {
              const Icon = getCraftIcon(theme.icon);
              const isSelected = activeCraftId === theme.id;
              const isCyan = theme.accent === "cyan";

              return (
                <Reveal key={theme.id} delay={idx * 0.06}>
                  <button
                    type="button"
                    aria-expanded={isSelected}
                    onClick={() =>
                      setActiveCraftId(isSelected ? "" : theme.id)
                    }
                    className={`group flex h-full w-full flex-col items-center rounded-2xl border px-5 py-6 text-center transition-all duration-250 ${
                      isSelected
                        ? isCyan
                          ? "border-cyan-glow/55 bg-cyan-glow/10"
                          : "border-violet-glow/55 bg-violet-glow/15"
                        : "border-line bg-surface/70 hover:-translate-y-1 hover:border-violet-glow/40 hover:bg-surface-hover"
                    }`}
                  >
                    <span
                      className={`grid h-12 w-12 place-items-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${
                        isCyan
                          ? "border-cyan-glow/30 bg-cyan-glow/10 text-cyan-glow"
                          : "border-violet-glow/30 bg-violet-glow/15 text-violet-bright"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h4 className="mt-4 font-display text-base font-bold text-ink">
                      {theme.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-soft">
                      {theme.oneLiner}
                    </p>
                  </button>
                </Reveal>
              );
            })}
          </div>

          {/* Minimal On-Interaction Reveal Drawer */}
          <AnimatePresence initial={false}>
            {activeCraft && (
              <motion.div
                key={activeCraft.id}
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: "auto", marginTop: 16 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="mx-auto max-w-2xl rounded-2xl border border-line bg-bg-elevated/80 px-6 py-4 text-center backdrop-blur-md">
                  <p className="text-sm leading-relaxed text-muted">
                    <span className="font-semibold text-ink">
                      {activeCraft.title}:{" "}
                    </span>
                    {activeCraft.detail}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
