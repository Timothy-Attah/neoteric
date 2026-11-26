export default function HeroBackground() {
  return (
    <>
      {/* Main Gradient */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#071C36_0%,#0B2E59_45%,#123D74_100%)]" />

      {/* Blueprint Grid */}
      <div
        className="
          absolute inset-0 -z-20
          opacity-[0.08]
          [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)]
          [background-size:48px_48px]
        "
      />

      {/* Top Glow */}
      <div
        className="
          absolute left-1/2 top-0
          -z-10
          h-[650px]
          w-[650px]
          -translate-x-1/2
          rounded-full
          bg-cyan-400/20
          blur-[140px]
        "
      />

      {/* Bottom Glow */}
      <div
        className="
          absolute bottom-0 right-0
          -z-10
          h-[420px]
          w-[420px]
          rounded-full
          bg-blue-500/15
          blur-[120px]
        "
      />

      {/* Decorative Lines */}
      <div className="absolute left-0 top-32 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="absolute left-0 top-80 h-px w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />
    </>
  );
}
