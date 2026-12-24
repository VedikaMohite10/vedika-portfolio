export default function AmbientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Subtle quiet dot grid */}
      <div className="bg-dot-grid absolute inset-0 opacity-45" />

      {/* Slow drifting top-left violet wash */}
      <div
        className="animate-drift-slow absolute -left-48 -top-48 h-[38rem] w-[38rem] rounded-full opacity-80 blur-[130px]"
        style={{ background: "radial-gradient(circle, var(--glow-a) 0%, transparent 70%)" }}
      />

      {/* Slow drifting right electric-blue wash */}
      <div
        className="animate-drift-reverse absolute -right-40 top-[16%] h-[34rem] w-[34rem] rounded-full opacity-70 blur-[130px]"
        style={{ background: "radial-gradient(circle, var(--glow-b) 0%, transparent 70%)" }}
      />

      {/* Quiet lower violet depth */}
      <div
        className="absolute bottom-[-12%] left-[28%] h-[28rem] w-[28rem] rounded-full opacity-50 blur-[140px]"
        style={{ background: "radial-gradient(circle, var(--glow-a) 0%, transparent 72%)" }}
      />
    </div>
  );
}
