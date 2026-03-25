"use client";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer
      aria-label="Site footer"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "clamp(48px,7vw,96px) 0 clamp(32px,4vw,48px)",
      }}
    >
      <div className="container">
        {/* Top */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr",
          gap: "clamp(32px,4vw,64px)",
          marginBottom: "clamp(48px,6vw,80px)",
        }}>
          {/* Brand */}
          <div>
            <div style={{ marginBottom: "20px" }}>
              <Logo height={24} style={{ color: "#ffffff" }} />
            </div>
            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.3)", lineHeight: 1.7, maxWidth: "240px" }}>
              Merging AI agents in your life. Decentralized. Persistent. Sovereign.
            </p>
            <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.18)", marginTop: "16px" }}>
              Launched February 2026<br />by Animoca Brands & Ethoswarm
            </p>
          </div>

          {/* Links */}
          {[
            { label: "Product", items: ["How it works", "Use cases", "Pricing", "Changelog"] },
            { label: "Company", items: ["About", "Ethoswarm", "Superior Trade", "Press"] },
            { label: "Legal", items: ["Privacy", "Terms", "Cookies"] },
          ].map(({ label, items }) => (
            <nav key={label} aria-label={label}>
              <p style={{
                fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em",
                textTransform: "uppercase", color: "rgba(255,255,255,0.2)",
                marginBottom: "20px",
              }}>{label}</p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
                {items.map(item => (
                  <li key={item}>
                    <a href="#" style={{
                      fontSize: "14px", color: "rgba(255,255,255,0.4)",
                      textDecoration: "none", transition: "color 0.2s",
                    }}
                      onMouseOver={e => (e.currentTarget.style.color = "#fff")}
                      onMouseOut={e => (e.currentTarget.style.color = "rgba(255,255,255,0.4)")}
                    >{item}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom */}
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.05)",
          paddingTop: "28px",
          display: "flex", justifyContent: "space-between",
          alignItems: "center", flexWrap: "wrap", gap: "16px",
        }}>
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.2)" }}>
            © 2026 Animoca Brands. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "28px" }}>
            {["Twitter / X", "Telegram", "Discord"].map(s => (
              <a key={s} href="#" style={{
                fontSize: "13px", color: "rgba(255,255,255,0.25)",
                textDecoration: "none", transition: "color 0.2s",
              }}
                onMouseOver={e => (e.currentTarget.style.color = "#fff")}
                onMouseOut={e => (e.currentTarget.style.color = "rgba(255,255,255,0.25)")}
              >{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
