"use client";
const personas = [
  { role: "DeFi Trader", body: "Positions tracked, alerts set across platforms." },
  { role: "Music Producer", body: "Royalty splits tracked, collabs discovered." },
  { role: "Student", body: "Notes organised, exam prep in half the time." },
  { role: "Game Designer", body: "Token sinks, inflation rates — spotted instantly." },
  { role: "Small Business Owner", body: "Invoices, emails, schedule — all managed." },
  { role: "Content Creator", body: "Research, scheduling, analytics — simplified." },
  { role: "Traveler", body: "Flights, itineraries, translations on the go." },
  { role: "UI Designer", body: "Dark/light mode switching across files instantly." },
  { role: "Team Lead", body: "Weekly reports write themselves. Payouts tracked." },
  { role: "NFT Curator", body: "Collection metrics and market trends in one place." },
];

export default function UseCasesV2() {
  return (
    <section style={{ background: "#1E3070", padding: "clamp(80px,10vw,140px) clamp(20px,4vw,80px)" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>

        {/* Header */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "flex-end",
          flexWrap: "wrap", gap: 32,
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          paddingBottom: "clamp(32px,4vw,64px)",
          marginBottom: "clamp(40px,5vw,72px)",
        }}>
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#F07020", marginBottom: 20 }}>
              ◈ What your Mind can do
            </p>
            <h2 style={{
              fontSize: "clamp(40px,5.5vw,80px)", fontWeight: 900,
              letterSpacing: "-0.035em", lineHeight: 0.95, color: "#fff",
            }}>Works for every<br />kind of person.</h2>
          </div>
          <p style={{ fontSize: 16, lineHeight: 1.7, color: "rgba(255,255,255,0.5)", maxWidth: 340 }}>
            Across roles and industries, your Mind learns your workflow and handles
            the heavy lifting.
          </p>
        </div>

        {/* Persona grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 2 }}>
          {personas.map((p, i) => (
            <div key={p.role} style={{
              background: i === 0 ? "#F07020" : "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              padding: "clamp(20px,2vw,32px)",
              transition: "background 0.2s",
              borderRadius: 0,
            }}
              onMouseOver={e => (e.currentTarget as HTMLElement).style.background = i === 0 ? "#D4824A" : "rgba(255,255,255,0.08)"}
              onMouseOut={e => (e.currentTarget as HTMLElement).style.background = i === 0 ? "#F07020" : "rgba(255,255,255,0.04)"}
            >
              <h3 style={{ fontSize: 14, fontWeight: 800, color: "#fff", marginBottom: 10, letterSpacing: "-0.01em" }}>{p.role}</h3>
              <p style={{ fontSize: 13, lineHeight: 1.6, color: i === 0 ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.45)" }}>{p.body}</p>
            </div>
          ))}
          {/* +more tile */}
          <div style={{
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.08)",
            padding: "clamp(20px,2vw,32px)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.25)" }}>+ more</span>
          </div>
        </div>
      </div>
    </section>
  );
}
