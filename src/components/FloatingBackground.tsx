export function FloatingBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      {/* gradient base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, color-mix(in oklab, var(--brand) 22%, transparent), transparent 60%)",
        }}
      />
      {/* animated grid */}
      <div className="absolute inset-0 grid-bg" />
      {/* floating orbs */}
      <div
        className="orb orb-float"
        style={{
          top: "-10%",
          left: "-10%",
          width: "55vw",
          height: "55vw",
          background:
            "radial-gradient(circle, var(--brand) 0%, transparent 70%)",
        }}
      />
      <div
        className="orb orb-float-alt"
        style={{
          bottom: "-15%",
          right: "-10%",
          width: "60vw",
          height: "60vw",
          background:
            "radial-gradient(circle, var(--brand-glow) 0%, transparent 70%)",
          opacity: 0.45,
        }}
      />
      <div
        className="orb orb-float"
        style={{
          top: "40%",
          right: "20%",
          width: "30vw",
          height: "30vw",
          background:
            "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
          opacity: 0.25,
          animationDelay: "-8s",
        }}
      />
      {/* vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, color-mix(in oklab, var(--background) 80%, transparent) 100%)",
        }}
      />
    </div>
  );
}
