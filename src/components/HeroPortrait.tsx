import { motion } from "framer-motion";

interface HeroPortraitProps {
  src: string;
  alt: string;
}

export default function HeroPortrait({ src, alt }: HeroPortraitProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-[300px] sm:max-w-[330px] lg:ml-auto lg:mr-0 lg:max-w-[355px]"
    >
      <div className="relative overflow-hidden rounded-2xl border border-line bg-bg-secondary p-2 shadow-elevated">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-surface">
          <img
            src={src}
            alt={alt}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/35 to-transparent dark:from-[#090b12]/55"
          />
        </div>
      </div>
    </motion.div>
  );
}
