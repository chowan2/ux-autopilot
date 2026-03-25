"use client";
const INTEGRATIONS = [
  { name: "Google Calendar", icon: "📅" },
  { name: "Telegram", icon: "✈" },
  { name: "Gmail", icon: "M" },
  { name: "Slack", icon: "✦" },
  { name: "Discord", icon: "🎮" },
  { name: "GitHub", icon: "⬡" },
  { name: "Notion", icon: "N" },
  { name: "Spotify", icon: "◉" },
  { name: "Nansen", icon: "◈" },
  { name: "Dune", icon: "◐" },
  { name: "OpenRouter", icon: "◁" },
  { name: "Strava", icon: "⚡" },
  { name: "Apify", icon: "▲" },
  { name: "SerpApi", icon: "S" },
];

export default function IntegrationsV2() {
  return (
    <section style={{
      background: "#1E3070",
      padding: "clamp(48px,6vw,80px) clamp(20px,4vw,80px)",
    }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{
          display: "flex", alignItems: "center",
          justifyContent: "space-between", flexWrap: "wrap", gap: 24,
          marginBottom: 32,
        }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)" }}>
            Works with your favourite apps
          </p>
          <span style={{ fontSize: 13, color: "rgba(255,255,255,0.3)" }}>+ more coming</span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {INTEGRATIONS.map(({ name, icon }) => (
            <div key={name} style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "8px 16px",
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 8,
              fontSize: 13, fontWeight: 500, color: "rgba(255,255,255,0.7)",
              transition: "background 0.2s, color 0.2s",
              whiteSpace: "nowrap",
            }}
              onMouseOver={e => {
                (e.currentTarget as HTMLElement).style.background = "rgba(240,112,32,0.15)";
                (e.currentTarget as HTMLElement).style.color = "#fff";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(240,112,32,0.3)";
              }}
              onMouseOut={e => {
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)";
                (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.7)";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
              }}
            >
              <span style={{ fontSize: 12, opacity: 0.7 }}>{icon}</span>
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
