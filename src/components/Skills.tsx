import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, SectionHeading } from "./Reveal";
import { TechLogo } from "./TechLogos";
import {
  TechCategoryId,
  TechItem,
  techCategories,
  techItems,
} from "../data/content";

type FilterId = TechCategoryId | "all";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<FilterId>("backend");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const visibleItems =
    activeCategory === "all"
      ? techItems
      : techItems.filter((item) => item.category === activeCategory);

  const inspected: TechItem | null =
    techItems.find((t) => t.id === hoveredId) ?? null;

  const activeCategoryMeta = techCategories.find(
    (c) => c.id === activeCategory
  );

  // Compute balanced constellation coordinates inside a 500x380 SVG/CSS stage
  const cx = 250;
  const cy = 190;
  const rx = 178;
  const ry = 132;

  const positionedNodes = visibleItems.map((item, idx) => {
    const angle = (idx / visibleItems.length) * Math.PI * 2 - Math.PI / 2;
    return {
      item,
      x: cx + rx * Math.cos(angle),
      y: cy + ry * Math.sin(angle),
    };
  });

  return (
    <section id="skills" className="relative px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Tools &"
          highlight="Technologies"
          subtitle="Hover or tap any logo to explore how I use it."
        />

        {/* Category Switcher Tabs */}
        <Reveal className="mb-10 flex flex-wrap justify-center gap-2">
          {techCategories.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.id);
                  setHoveredId(null);
                }}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active ? "text-white" : "border border-line bg-surface text-muted hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="tech-cat-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-indigo-brand via-violet-soft to-purple-500 shadow-[0_6px_22px_-8px_rgba(139,92,246,0.7)]"
                  />
                )}
                {cat.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setHoveredId(null);
            }}
            className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              activeCategory === "all"
                ? "text-white"
                : "border border-line bg-surface text-muted hover:text-ink"
            }`}
          >
            {activeCategory === "all" && (
              <motion.span
                layoutId="tech-cat-pill"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-indigo-brand via-violet-soft to-purple-500 shadow-[0_6px_22px_-8px_rgba(139,92,246,0.7)]"
              />
            )}
            All ({techItems.length})
          </button>
        </Reveal>

        {/* Desktop Interactive Constellation View (when a specific category is selected) */}
        {activeCategory !== "all" && (
          <div className="hidden md:block">
            <div className="glass-card relative mx-auto h-[410px] w-full max-w-[680px] overflow-hidden rounded-[2rem] p-6">
              <div className="relative h-full w-full">
                {/* Constellation Rings & Dynamic Connecting Lines */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 500 380"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  {/* Subtle geometric orbit guides */}
                  <ellipse
                    cx={cx}
                    cy={cy}
                    rx={rx}
                    ry={ry}
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray="4 6"
                    className="text-violet-glow/20"
                  />
                  <ellipse
                    cx={cx}
                    cy={cy}
                    rx={rx * 0.56}
                    ry={ry * 0.56}
                    fill="none"
                    stroke="currentColor"
                    className="text-cyan-glow/10"
                  />

                  {/* Lines connecting center hub to each technology node */}
                  {positionedNodes.map(({ item, x, y }) => {
                    const isHovered = hoveredId === item.id;
                    return (
                      <line
                        key={`line-${item.id}`}
                        x1={cx}
                        y1={cy}
                        x2={x}
                        y2={y}
                        stroke={isHovered ? item.color : "rgba(139, 92, 246, 0.22)"}
                        strokeWidth={isHovered ? 2 : 1}
                        strokeOpacity={isHovered ? 0.9 : 0.7}
                        style={{ transition: "all 0.25s ease" }}
                      />
                    );
                  })}
                </svg>

                {/* Center Focal Inspector Node */}
                <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex w-56 -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-2xl border border-line bg-bg-elevated/90 px-4 py-3.5 text-center shadow-[0_12px_36px_-14px_rgba(0,0,0,0.7)] backdrop-blur-md">
                  <AnimatePresence mode="wait">
                    {inspected ? (
                      <motion.div
                        key={inspected.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="flex flex-col items-center"
                      >
                        <TechLogo id={inspected.id} className="h-7 w-7" />
                        <p className="mt-1.5 font-display text-sm font-bold text-ink">
                          {inspected.name}
                        </p>
                        <p className="mt-1 text-[11px] leading-snug text-muted">
                          {inspected.description}
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={activeCategory}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                      >
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan-glow">
                          {visibleItems.length} Technologies
                        </p>
                        <p className="mt-1 font-display text-base font-bold text-ink">
                          {activeCategoryMeta?.label}
                        </p>
                        <p className="mt-1 text-[11px] text-soft">
                          Hover a node to inspect
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Technology Logo Nodes */}
                {positionedNodes.map(({ item, x, y }, idx) => {
                  const isHovered = hoveredId === item.id;
                  const leftPct = (x / 500) * 100;
                  const topPct = (y / 380) * 100;

                  return (
                    <motion.button
                      key={`${activeCategory}-${item.id}`}
                      type="button"
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.35,
                        delay: idx * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onMouseEnter={() => setHoveredId(item.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onFocus={() => setHoveredId(item.id)}
                      onBlur={() => setHoveredId(null)}
                      aria-label={`${item.name}: ${item.description}`}
                      style={{
                        left: `${leftPct}%`,
                        top: `${topPct}%`,
                        boxShadow: isHovered
                          ? `0 0 26px -6px ${item.color}`
                          : undefined,
                        borderColor: isHovered ? item.color : undefined,
                      }}
                      className="group absolute z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 rounded-2xl border border-line bg-bg-elevated/95 px-3.5 py-2.5 backdrop-blur-md transition-all duration-200 hover:z-30 hover:scale-110 focus:outline-none"
                    >
                      <TechLogo id={item.id} className="h-7 w-7" />
                      <span className="whitespace-nowrap font-mono text-[10px] font-medium text-muted transition-colors group-hover:text-ink">
                        {item.name}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Responsive Logo Grid (used on Mobile AND for "All" view on Desktop) */}
        <div
          className={activeCategory === "all" ? "block" : "block md:hidden"}
        >
          <motion.div
            layout
            className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6"
          >
            {visibleItems.map((item, idx) => {
              const isSelected = hoveredId === item.id;
              return (
                <motion.button
                  key={item.id}
                  layout
                  type="button"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25, delay: Math.min(idx * 0.02, 0.3) }}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setHoveredId(isSelected ? null : item.id)}
                  style={{
                    borderColor: isSelected ? item.color : undefined,
                    boxShadow: isSelected
                      ? `0 0 20px -8px ${item.color}`
                      : undefined,
                  }}
                  className="glass-card flex flex-col items-center justify-center gap-2 rounded-2xl p-4 text-center transition-transform duration-200 hover:-translate-y-1"
                >
                  <TechLogo id={item.id} className="h-7 w-7" />
                  <span className="font-mono text-[10px] font-medium leading-tight text-muted">
                    {item.name}
                  </span>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Minimal Inline Inspector Bar */}
          <div className="mt-5 flex min-h-[3.25rem] items-center justify-center rounded-2xl border border-line bg-bg-elevated/70 px-5 py-3 text-center backdrop-blur-md">
            <AnimatePresence mode="wait">
              {inspected ? (
                <motion.p
                  key={inspected.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="text-xs text-muted sm:text-sm"
                >
                  <span className="font-semibold text-ink">
                    {inspected.name}:{" "}
                  </span>
                  {inspected.description}
                </motion.p>
              ) : (
                <motion.p
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-xs text-soft"
                >
                  Hover or tap any technology logo for a quick summary.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
