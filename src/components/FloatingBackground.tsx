export function FloatingBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, color-mix(in oklab, var(--brand) 26%, transparent), transparent 60%)",
        }}
      />
      <div className="aurora" />
      <div className="absolute inset-0 grid-bg" />
      <div
        className="orb orb-float"
        style={{
          top: "-10%",
          left: "-10%",
          width: "55vw",
          height: "55vw",
          background: "radial-gradient(circle, var(--brand) 0%, transparent 70%)",
        }}
      />
      <div
        className="orb orb-float-alt"
        style={{
          bottom: "-15%",
          right: "-10%",
          width: "60vw",
          height: "60vw",
          background: "radial-gradient(circle, var(--brand-glow) 0%, transparent 70%)",
          opacity: 0.5,
        }}
      />
      <div
        className="orb orb-float"
        style={{
          top: "40%",
          right: "20%",
          width: "30vw",
          height: "30vw",
          background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
          opacity: 0.3,
          animationDelay: "-8s",
        }}
      />
      <div
        className="orb orb-float-alt"
        style={{
          top: "60%",
          left: "10%",
          width: "35vw",
          height: "35vw",
          background: "radial-gradient(circle, var(--brand) 0%, transparent 70%)",
          opacity: 0.35,
          animationDelay: "-5s",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 35%, color-mix(in oklab, var(--background) 85%, transparent) 100%)",
        }}
      />
    </div>
  );
}
