import { MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { profile } from "../data/content";

export default function HeroPortrait() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 100, damping: 20 });
  const sy = useSpring(my, { stiffness: 100, damping: 20 });

  const rotateY = useTransform(sx, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const floatX = useTransform(sx, [-0.5, 0.5], [10, -10]);
  const floatY = useTransform(sy, [-0.5, 0.5], [8, -8]);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative mx-auto flex w-full max-w-[460px] items-center justify-center py-6 [perspective:1200px]"
    >
      {/* Abstract geometric wireframe orbital rings filling the right-side space */}
      <svg
        aria-hidden="true"
        viewBox="0 0 460 460"
        className="animate-spin-slow pointer-events-none absolute inset-0 h-full w-full opacity-55"
        fill="none"
      >
        <defs>
          <linearGradient id="orbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#818cf8" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#a855f7" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <circle cx="230" cy="230" r="208" stroke="url(#orbitGrad)" strokeWidth="1" strokeDasharray="6 10" />
        <ellipse cx="230" cy="230" rx="218" ry="120" stroke="url(#orbitGrad)" strokeWidth="1" transform="rotate(-24 230 230)" />
        <ellipse cx="230" cy="230" rx="200" ry="102" stroke="rgba(96,165,250,0.22)" strokeWidth="1" transform="rotate(32 230 230)" />
        <circle cx="426" cy="176" r="4" fill="#60a5fa" />
        <circle cx="52" cy="306" r="3.5" fill="#a855f7" />
        <circle cx="280" cy="28" r="3" fill="#818cf8" />
      </svg>

      {/* Subtle violet + blue ambient halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-10 rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 35% 30%, rgba(124, 58, 237, 0.38), transparent 60%), radial-gradient(circle at 75% 75%, rgba(59, 130, 246, 0.28), transparent 60%)",
        }}
      />

      {/* Tilted Abstract Card Composition */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full max-w-[300px] sm:max-w-[325px]"
      >
        {/* Back offset architectural glass plane for subtle 3D depth */}
        <div
          aria-hidden="true"
          className="absolute -right-4 -top-4 h-full w-full rounded-[1.8rem] border border-cyan-glow/20 bg-gradient-to-br from-indigo-brand/10 via-transparent to-violet-glow/10 backdrop-blur-sm"
        />

        {/* Main Portrait Card */}
        <div className="relative overflow-hidden rounded-[1.8rem] border border-violet-glow/35 bg-gradient-to-br from-indigo-brand/25 via-transparent to-cyan-glow/20 p-[1.5px] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.8)]">
          <div className="dark-surface relative aspect-[4/5] w-full overflow-hidden rounded-[calc(1.8rem-1.5px)] bg-[#0b0d26]">
            <img
              src={profile.photo}
              alt={profile.name}
              className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#060718]/85 via-[#060718]/25 to-transparent"
            />
            <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#07091e]/75 px-3.5 py-2 backdrop-blur-md">
              <div className="min-w-0">
                <p className="truncate font-display text-xs font-bold text-white">
                  {profile.name}
                </p>
                <p className="truncate text-[10px] text-slate-300">
                  {profile.location}
                </p>
              </div>
              <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-glow shadow-[0_0_8px_#60a5fa]" />
            </div>
          </div>
        </div>

        {/* Minimal Floating Code Snippet Accent Card (desktop) */}
        <motion.div
          style={{ x: floatX, y: floatY }}
          className="animate-float-subtle dark-surface absolute -bottom-5 -left-10 hidden rounded-2xl border border-violet-glow/30 bg-[#0b0e28]/90 px-4 py-3 font-mono text-[10.5px] leading-relaxed text-slate-300 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)] backdrop-blur-xl sm:block"
        >
          <div className="mb-1.5 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-violet-soft/80" />
            <span className="h-2 w-2 rounded-full bg-cyan-glow/80" />
            <span className="ml-1 text-[9.5px] text-slate-400">Engineer.java</span>
          </div>
          <p>
            <span className="text-violet-bright">focus</span> ={" "}
            <span className="text-cyan-glow">&quot;Backend &amp; AI&quot;</span>;
          </p>
          <p>
            <span className="text-violet-bright">craft</span> ={" "}
            <span className="text-indigo-300">&quot;Clean Systems&quot;</span>;
          </p>
        </motion.div>

        {/* Subtle Top-Right Glass Pill */}
        <motion.div
          style={{ x: floatX, y: floatY }}
          className="dark-surface absolute -right-8 top-10 hidden rounded-xl border border-cyan-glow/30 bg-[#0b0e28]/88 px-3 py-1.5 font-mono text-[10px] font-medium text-cyan-glow shadow-[0_14px_30px_-10px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:block"
        >
          Java · Full-Stack · AI
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
