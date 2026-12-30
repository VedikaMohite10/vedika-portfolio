import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { BrandIcon } from "./BrandIcon";
import { Reveal, SectionHeader } from "./Reveal";
import { TechItem, techCategories } from "../data/content";

interface TooltipState {
  item: TechItem;
  top?: number;
  bottom?: number;
  left: number;
  arrowLeft: number;
  placement: "top" | "bottom";
}

const TOOLTIP_MAX_WIDTH = 248;
const VIEWPORT_PADDING = 12;
const GAP = 10;

export default function Skills() {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const activeIdRef = useRef<string | null>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const computeAndShow = useCallback((item: TechItem) => {
    const el = buttonRefs.current[item.id];
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const width = Math.min(TOOLTIP_MAX_WIDTH, vw - VIEWPORT_PADDING * 2);

    // Center horizontally over the button, clamped inside viewport margins
    const idealLeft = rect.left + rect.width / 2 - width / 2;
    const left = Math.max(
      VIEWPORT_PADDING,
      Math.min(idealLeft, vw - VIEWPORT_PADDING - width)
    );
    const arrowLeft = Math.max(
      14,
      Math.min(rect.left + rect.width / 2 - left, width - 14)
    );

    // Prefer placement above; flip below if insufficient space above
    const estimatedHeight = 96;
    const hasRoomAbove = rect.top - GAP - estimatedHeight > VIEWPORT_PADDING;
    const hasRoomBelow = rect.bottom + GAP + estimatedHeight < vh - VIEWPORT_PADDING;
    const placement: "top" | "bottom" =
      hasRoomAbove || !hasRoomBelow ? "top" : "bottom";

    activeIdRef.current = item.id;
    setTooltip({
      item,
      top: placement === "bottom" ? rect.bottom + GAP : undefined,
      bottom: placement === "top" ? vh - rect.top + GAP : undefined,
      left,
      arrowLeft,
      placement,
    });
  }, []);

  const hideTooltip = useCallback((id?: string) => {
    if (id && activeIdRef.current !== id) return;
    activeIdRef.current = null;
    setTooltip(null);
  }, []);

  // Dismiss on scroll, resize, Escape, or tap outside (mobile friendly)
  useEffect(() => {
    if (!tooltip) return;

    const onScrollOrResize = () => hideTooltip();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") hideTooltip();
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      const activeEl = buttonRefs.current[tooltip.item.id];
      if (activeEl && target && !activeEl.contains(target)) {
        hideTooltip();
      }
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true, capture: true });
    window.addEventListener("resize", onScrollOrResize);
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("scroll", onScrollOrResize, { capture: true });
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [tooltip, hideTooltip]);

  return (
    <section
      id="skills"
      className="relative border-t border-line/60 px-6 py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          kicker="Capabilities"
          title="Technical Skills"
          description="Languages, frameworks, databases, and tools used across coursework, internships, and engineering projects. Hover or focus any item for usage context."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {techCategories.map((category, idx) => (
            <Reveal key={category.id} delay={idx * 0.04}>
              <div className="surface-card flex h-full flex-col rounded-2xl p-6">
                <h3 className="type-card-heading mb-5 border-b border-line pb-3.5 text-ink">
                  {category.title}
                </h3>

                <ul className="grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2">
                  {category.items.map((item) => {
                    const isActive = tooltip?.item.id === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          ref={(node) => {
                            buttonRefs.current[item.id] = node;
                          }}
                          type="button"
                          onMouseEnter={() => computeAndShow(item)}
                          onMouseLeave={() => hideTooltip(item.id)}
                          onFocus={() => computeAndShow(item)}
                          onBlur={() => hideTooltip(item.id)}
                          onClick={() => {
                            if (isActive) {
                              hideTooltip(item.id);
                            } else {
                              computeAndShow(item);
                            }
                          }}
                          aria-describedby={isActive ? `skill-tip-${item.id}` : undefined}
                          className={`group flex min-h-[44px] w-full items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-all duration-200 ${
                            isActive
                              ? "border-accent/55 bg-accent-soft text-ink"
                              : "border-line bg-bg-secondary/60 text-muted hover:border-line-strong hover:bg-surface-hover hover:text-ink"
                          }`}
                        >
                          <span className="grid h-6 w-6 shrink-0 place-items-center transition-transform duration-200 group-hover:scale-110">
                            <BrandIcon id={item.id} className="h-[19px] w-[19px]" />
                          </span>
                          <span className="truncate text-[13.5px] font-medium text-ink/95">
                            {item.name}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Portal-rendered opaque tooltip — immune to clipping, stacking contexts, and layout shift */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {tooltip && (
              <motion.div
                key={tooltip.item.id}
                id={`skill-tip-${tooltip.item.id}`}
                role="tooltip"
                initial={{
                  opacity: 0,
                  y: tooltip.placement === "top" ? 4 : -4,
                }}
                animate={{ opacity: 1, y: 0 }}
                exit={{
                  opacity: 0,
                  y: tooltip.placement === "top" ? 4 : -4,
                }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: "fixed",
                  top: tooltip.top,
                  bottom: tooltip.bottom,
                  left: tooltip.left,
                  width: `min(${TOOLTIP_MAX_WIDTH}px, calc(100vw - ${VIEWPORT_PADDING * 2}px))`,
                  zIndex: 90,
                }}
                className="pointer-events-none rounded-xl border border-[#cdd4e2] bg-[#ffffff] px-3.5 py-2.5 text-[12.5px] leading-relaxed text-[#0f1420] shadow-[0_14px_34px_-8px_rgba(15,20,32,0.22)] dark:border-[#353e54] dark:bg-[#111522] dark:text-[#f4f5f7] dark:shadow-[0_16px_38px_-8px_rgba(0,0,0,0.78)]"
              >
                <p className="font-semibold text-[#0f1420] dark:text-[#f4f5f7]">
                  {tooltip.item.name}
                </p>
                <p className="mt-0.5 text-[#4b5568] dark:text-[#cbd5e1]">
                  {tooltip.item.usage}
                </p>
                <span
                  aria-hidden="true"
                  style={{ left: tooltip.arrowLeft }}
                  className={`absolute h-2.5 w-2.5 -translate-x-1/2 rotate-45 bg-[#ffffff] dark:bg-[#111522] ${
                    tooltip.placement === "top"
                      ? "-bottom-[5.5px] border-b border-r border-[#cdd4e2] dark:border-[#353e54]"
                      : "-top-[5.5px] border-l border-t border-[#cdd4e2] dark:border-[#353e54]"
                  }`}
                />
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
