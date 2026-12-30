export default function AmbientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Subtle architectural grid faded smoothly away from top */}
      <div className="bg-subtle-grid absolute inset-0" />

      {/* Minimal top radial ambient light */}
      <div
        className="absolute left-1/2 top-[-14rem] h-[44rem] w-[72rem] -translate-x-1/2 rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(ellipse at center, var(--ambient-a) 0%, var(--ambient-b) 42%, transparent 72%)",
        }}
      />

      {/* Ultra-subtle noise grain for editorial depth */}
      <div className="bg-noise absolute inset-0" />
    </div>
  );
}
