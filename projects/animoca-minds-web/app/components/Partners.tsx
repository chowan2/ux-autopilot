const partners = [
  "Animoca Brands", "Ethoswarm", "CryptoSlam", "Superior Trade",
  "Animoca Brands", "Ethoswarm", "CryptoSlam", "Superior Trade",
];

export default function Partners() {
  return (
    <section
      aria-label="Partners"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        padding: "32px 0",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Fade edges */}
      <div style={{
        position: "absolute", left: 0, top: 0, bottom: 0, width: "180px", zIndex: 2,
        background: "linear-gradient(to right, #07090F, transparent)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", right: 0, top: 0, bottom: 0, width: "180px", zIndex: 2,
        background: "linear-gradient(to left, #07090F, transparent)",
        pointerEvents: "none",
      }} />

      <div className="ticker-inner">
        {partners.map((name, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: "48px",
            paddingRight: "48px",
          }}>
            <span style={{
              fontSize: "13px", fontWeight: 700,
              color: "rgba(255,255,255,0.2)",
              letterSpacing: "0.06em", textTransform: "uppercase",
              whiteSpace: "nowrap",
              transition: "color 0.2s",
            }}>{name}</span>
            <span style={{ color: "rgba(240,112,32,0.3)", fontSize: "10px" }}>✦</span>
          </div>
        ))}
      </div>
    </section>
  );
}
