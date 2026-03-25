function BackgroundTexture() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9] opacity-15 mix-blend-soft-light"
      style={{
        backgroundImage:
          "radial-gradient(rgba(255, 255, 255, 0.42) 0.5px, transparent 0.5px), radial-gradient(rgba(0, 0, 0, 0.55) 0.6px, transparent 0.6px)",
        backgroundPosition: "0 0, 13px 9px",
        backgroundSize: "3px 3px, 4px 4px",
      }}
    />
  );
}

export default BackgroundTexture;
