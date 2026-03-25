"use client";
export default function CTAv2() {
  return (
    <section style={{ background: "#F07020", padding: "clamp(80px,10vw,140px) clamp(20px,4vw,80px)" }}>
      <div style={{
        maxWidth: 1400, margin: "0 auto",
        display: "grid", gridTemplateColumns: "1fr auto",
        alignItems: "center", gap: "clamp(32px,5vw,96px)",
      }}>
        <div>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginBottom: 20 }}>
            Accessible, Ready-to-Use, Effortless Adoption
          </p>
          <h2 style={{
            fontSize: "clamp(40px,6vw,96px)", fontWeight: 900,
            letterSpacing: "-0.04em", lineHeight: 0.95,
            color: "#fff", marginBottom: 28,
          }}>
            Your Mind is<br />waiting for you.
          </h2>
          <p style={{ fontSize: "clamp(15px,1.3vw,18px)", lineHeight: 1.7, color: "rgba(255,255,255,0.75)", maxWidth: 440 }}>
            Set it up in 2 minutes. No credit card. No tech skills.
            Just a smarter way to live and work.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16, flexShrink: 0 }}>
          <a href="#" style={{
            display: "inline-flex", alignItems: "center", gap: 10,
            background: "#fff", color: "#F07020",
            fontSize: 15, fontWeight: 800, padding: "18px 40px",
            borderRadius: 9999, textDecoration: "none",
            transition: "transform 0.2s, box-shadow 0.2s",
            whiteSpace: "nowrap",
          }}
            onMouseOver={e => {
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 40px rgba(0,0,0,0.2)";
            }}
            onMouseOut={e => {
              (e.currentTarget as HTMLElement).style.transform = "";
              (e.currentTarget as HTMLElement).style.boxShadow = "";
            }}
          >
            Get started free →
          </a>
          <a href="#" style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.7)",
            textDecoration: "none",
          }}>Learn how it works</a>
        </div>
      </div>
    </section>
  );
}
