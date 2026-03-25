const INTEGRATIONS = [
  // Row 1
  { name: "Telegram", icon: "✈" },
  { name: "Discord", icon: "🎮" },
  { name: "Slack", icon: "✦" },
  { name: "Gmail", icon: "M" },
  { name: "Google Calendar", icon: "📅" },
  { name: "GitHub", icon: "⬡" },
  // Row 2
  { name: "Nansen", icon: "◈" },
  { name: "Dune", icon: "◐" },
  { name: "Coinglass", icon: "◆" },
  { name: "Perplexity", icon: "✳" },
  { name: "OpenRouter", icon: "◁" },
  { name: "Steam", icon: "⚙" },
  // Row 3
  { name: "Apify", icon: "▲" },
  { name: "SerpApi", icon: "S" },
  { name: "Duffel", icon: "❯❯" },
  { name: "Strava", icon: "⚡" },
  { name: "Spotify", icon: "◉" },
];

export default function Integrations() {
  return (
    <section style={{
      padding: "clamp(48px,7vw,96px) 0",
      borderTop: "1px solid rgba(255,255,255,0.06)",
    }}>
      <div className="container">
        <p style={{
          fontSize: "11px", fontWeight: 700, letterSpacing: "0.15em",
          textTransform: "uppercase", color: "rgba(255,255,255,0.25)",
          marginBottom: "24px",
        }}>
          Integrations
        </p>

        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
        }}>
          {INTEGRATIONS.map(({ name, icon }) => (
            <div
              key={name}
              style={{
                display: "flex", alignItems: "center", gap: "8px",
                padding: "8px 14px",
                borderRadius: "8px",
                border: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(255,255,255,0.03)",
                fontSize: "13px", fontWeight: 500,
                color: "rgba(255,255,255,0.55)",
                whiteSpace: "nowrap",
                transition: "border-color 0.2s, color 0.2s, background 0.2s",
              }}
              onMouseOver={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.18)";
                (e.currentTarget as HTMLDivElement).style.color = "rgba(255,255,255,0.85)";
                (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.06)";
              }}
              onMouseOut={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.08)";
                (e.currentTarget as HTMLDivElement).style.color = "rgba(255,255,255,0.55)";
                (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.03)";
              }}
            >
              <span style={{ fontSize: "12px", opacity: 0.7 }}>{icon}</span>
              {name}
            </div>
          ))}

          <div style={{
            display: "flex", alignItems: "center",
            padding: "8px 14px",
            fontSize: "13px", fontWeight: 500,
            color: "rgba(255,255,255,0.3)",
          }}>
            + more
          </div>
        </div>
      </div>
    </section>
  );
}
