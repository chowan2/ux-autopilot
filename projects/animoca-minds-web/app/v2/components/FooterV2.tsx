"use client";
export default function FooterV2() {
  return (
    <footer style={{ background: "#1E3070", padding: "clamp(48px,7vw,96px) clamp(20px,4vw,80px) clamp(32px,4vw,48px)" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{
          display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr",
          gap: "clamp(32px,4vw,64px)",
          marginBottom: "clamp(48px,6vw,80px)",
          paddingBottom: "clamp(40px,5vw,64px)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}>
          <div>
            <div style={{ marginBottom: 20 }}>
              <span style={{ fontWeight: 900, fontSize: 20, color: "#fff", letterSpacing: "-0.02em" }}>
                Animoca <span style={{ color: "#F07020" }}>Minds</span>
              </span>
            </div>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", lineHeight: 1.7, maxWidth: 240 }}>
              Your AI buddy. Bots that think, learn and work for you. No code needed.
            </p>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.2)", marginTop: 16 }}>
              Launched February 2026<br />by Animoca Brands & Ethoswarm
            </p>
          </div>

          {[
            { label: "Product", items: ["How it works", "Use cases", "Pricing", "Changelog"] },
            { label: "Company", items: ["About", "Ethoswarm", "Superior Trade", "Press"] },
            { label: "Legal", items: ["Privacy", "Terms", "Cookies"] },
          ].map(({ label, items }) => (
            <nav key={label}>
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)", marginBottom: 20 }}>{label}</p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                {items.map(item => (
                  <li key={item}>
                    <a href="#" style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", textDecoration: "none", transition: "color 0.2s" }}
                      onMouseOver={e => (e.currentTarget.style.color = "#fff")}
                      onMouseOut={e => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}
                    >{item}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.2)" }}>© 2026 Animoca Brands. All rights reserved.</p>
          <div style={{ display: "flex", gap: 28 }}>
            {["Twitter / X", "Telegram", "Discord"].map(s => (
              <a key={s} href="#" style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", textDecoration: "none", transition: "color 0.2s" }}
                onMouseOver={e => (e.currentTarget.style.color = "#fff")}
                onMouseOut={e => (e.currentTarget.style.color = "rgba(255,255,255,0.3)")}
              >{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
