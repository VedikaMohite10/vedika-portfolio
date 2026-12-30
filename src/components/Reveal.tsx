import { ReactNode } from "react";
import { motion } from "framer-motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className = "", delay = 0, y = 18 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  kicker?: string;
  title: string;
  description?: string;
}

export function SectionHeader({ kicker, title, description }: SectionHeaderProps) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      {kicker && (
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          {kicker}
        </p>
      )}
      <h2 className="type-section-heading text-ink">{title}</h2>
      {description && (
        <p className="mt-3.5 text-[16px] leading-relaxed text-muted sm:text-[17px]">
          {description}
        </p>
      )}
    </Reveal>
  );
}
