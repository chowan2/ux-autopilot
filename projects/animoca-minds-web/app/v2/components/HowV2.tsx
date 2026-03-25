"use client";
const steps = [
  { num: "01", tag: "1 minute", title: "Name it", body: "Pick what you want help with — news, schedule, tasks, spending. Give it a name and a job." },
  { num: "02", tag: "One tap", title: "Connect it", body: "Link to Telegram or Gmail in one tap. It shows up right inside apps you already use." },
  { num: "03", tag: "That's it", title: "Just ask", body: "Message it like a friend. Ask questions, give tasks, or let it send you daily updates." },
];

export default function HowV2() {
  return (
    <section style={{ background: "#F0EEE8", padding: "clamp(80px,10vw,140px) clamp(20px,4vw,80px)" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>

        <div style={{ marginBottom: "clamp(48px,6vw,96px)" }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#F07020", marginBottom: 20 }}>How it works</p>
          <h2 style={{
            fontSize: "clamp(40px,5.5vw,80px)", fontWeight: 900,
            letterSpacing: "-0.035em", lineHeight: 0.95, color: "#1E3070",
          }}>Set up in under<br />2 minutes.</h2>
        </div>

        {/* Steps — full-width editorial rows */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {steps.map((s, i) => (
            <div key={s.num} style={{
              display: "grid",
              gridTemplateColumns: "80px 1fr 1fr auto",
              gap: "clamp(24px,4vw,64px)",
              alignItems: "center",
              padding: "clamp(28px,3vw,48px) 0",
              borderBottom: i < steps.length - 1 ? "1px solid rgba(30,48,112,0.1)" : "none",
            }}>
              <span style={{ fontSize: "clamp(32px,4vw,56px)", fontWeight: 900, color: "rgba(30,48,112,0.12)", letterSpacing: "-0.04em" }}>{s.num}</span>
              <div>
                <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#F07020", display: "block", marginBottom: 10 }}>{s.tag}</span>
                <h3 style={{ fontSize: "clamp(24px,2.8vw,40px)", fontWeight: 900, color: "#1E3070", letterSpacing: "-0.025em", lineHeight: 1.05 }}>{s.title}</h3>
              </div>
              <p style={{ fontSize: "clamp(14px,1.2vw,16px)", lineHeight: 1.75, color: "rgba(30,48,112,0.6)", maxWidth: 360 }}>{s.body}</p>
              <div style={{
                width: 52, height: 52, borderRadius: "50%",
                border: "1.5px solid #F07020",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#F07020", fontSize: 20, flexShrink: 0,
              }}>→</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
