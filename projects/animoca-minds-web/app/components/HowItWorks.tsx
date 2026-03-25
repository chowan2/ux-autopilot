const steps = [
  {
    num: "01",
    title: "Name it",
    body: "Pick what you want your Mind to help with — staying on top of news, managing your schedule, tracking your spending. Give it a name and a job.",
    tag: "1 minute setup",
  },
  {
    num: "02",
    title: "Connect it",
    body: "Link it to Telegram or your email with one tap. Your Mind shows up right inside the apps you already use every day — nothing new to download.",
    tag: "One tap",
  },
  {
    num: "03",
    title: "Just ask",
    body: "Message your Mind like you'd text a friend. Ask questions, give it tasks, or just let it send you daily updates. It handles the rest.",
    tag: "That's it",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      style={{
        padding: "clamp(80px,12vw,160px) 0",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        position: "relative",
      }}
    >
      <div className="container">
        <div style={{ marginBottom: "clamp(60px,8vw,96px)", display: "flex", alignItems: "flex-start", gap: "32px" }}>
          {/* Vertical label */}
          <div style={{
            writingMode: "vertical-rl",
            textOrientation: "mixed",
            transform: "rotate(180deg)",
            fontSize: "10px", fontWeight: 700, letterSpacing: "0.2em",
            textTransform: "uppercase", color: "rgba(255,255,255,0.2)",
            flexShrink: 0, paddingTop: "4px",
          }}>Steps</div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px", flexWrap: "wrap" }}>
              <div className="overline">How it works</div>
              <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.2)", fontStyle: "italic", letterSpacing: "0.05em" }}>使い方</span>
            </div>
            <h2 id="how-heading" className="text-h1" style={{ color: "#fff", maxWidth: "480px" }}>
              Set up in<br />under 2 minutes.
            </h2>
          </div>
        </div>

        <div style={{ position: "relative" }}>
          {/* Connecting line */}
          <div aria-hidden="true" style={{
            position: "absolute",
            top: "28px", left: "28px", right: "28px",
            height: "1px",
            background: "linear-gradient(to right, rgba(240,112,32,0.3), rgba(74,94,160,0.3))",
            display: "none", // shown via media — simplified
          }} />

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "32px",
          }}>
            {steps.map((s, i) => (
              <div key={s.num} style={{ position: "relative" }}>
                {/* Step number */}
                <div style={{
                  fontSize: "clamp(64px,8vw,100px)",
                  fontWeight: 800,
                  color: "rgba(255,255,255,0.04)",
                  lineHeight: 1,
                  letterSpacing: "-0.04em",
                  marginBottom: "-16px",
                  userSelect: "none",
                }}>{s.num}</div>

                <div style={{
                  borderLeft: "2px solid rgba(240,112,32,0.4)",
                  paddingLeft: "28px",
                }}>
                  <span style={{
                    fontSize: "10px", fontWeight: 700,
                    color: "#F07020", letterSpacing: "0.15em",
                    textTransform: "uppercase", display: "block",
                    marginBottom: "12px",
                  }}>{s.tag}</span>
                  <h3 className="text-h2" style={{ color: "#fff", marginBottom: "16px" }}>{s.title}</h3>
                  <p className="text-body" style={{ maxWidth: "300px" }}>{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
