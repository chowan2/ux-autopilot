"use client";

export default function TelegramCTA() {
  return (
    <section
      id="telegram"
      aria-labelledby="telegram-heading"
      style={{
        padding: "clamp(80px,12vw,160px) 0",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background orange glow */}
      <div aria-hidden="true" style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%,-50%)",
        width: "800px", height: "400px", borderRadius: "50%",
        background: "radial-gradient(ellipse, rgba(240,112,32,0.12) 0%, transparent 70%)",
        filter: "blur(40px)", zIndex: 0,
        pointerEvents: "none",
      }} />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div style={{
          border: "1px solid rgba(240,112,32,0.2)",
          borderRadius: "32px",
          padding: "clamp(48px,7vw,96px)",
          background: "rgba(240,112,32,0.04)",
          backdropFilter: "blur(20px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: "32px",
        }}>
          <div className="overline">Telegram integration</div>

          <h2
            id="telegram-heading"
            className="text-h1"
            style={{ color: "#fff", maxWidth: "640px" }}
          >
            Your Mind lives<br />
            <span className="text-gradient">in Telegram.</span>
          </h2>

          <p className="text-body-lg" style={{ maxWidth: "480px" }}>
            Link your Telegram in seconds. Your Mind messages you, answers
            questions, and executes tasks — right inside your existing chats.
            No new app. No context switching.
          </p>

          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", justifyContent: "center" }}>
            <a href="#get-started" className="btn-primary">
              Link Telegram now
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2.5 7h9M7.5 3.5L11 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#how-it-works" className="btn-outline">Learn more</a>
          </div>

          {/* Fake chat preview */}
          <div style={{
            marginTop: "16px",
            background: "rgba(7,9,15,0.6)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: "20px",
            padding: "24px",
            width: "100%",
            maxWidth: "420px",
            textAlign: "left",
          }}>
            <div style={{
              display: "flex", alignItems: "center", gap: "10px",
              marginBottom: "20px",
              paddingBottom: "16px",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
            }}>
              <div style={{
                width: "36px", height: "36px", borderRadius: "50%",
                background: "linear-gradient(135deg, #1E3070, #4A5EA0)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "14px", fontWeight: 800, color: "#fff",
              }}>M</div>
              <div>
                <div style={{ fontSize: "14px", fontWeight: 700, color: "#fff" }}>My Mind</div>
                <div style={{ fontSize: "11px", color: "#F07020", display: "flex", alignItems: "center", gap: "4px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#F07020", display: "inline-block" }} />
                  online
                </div>
              </div>
            </div>
            {[
              { from: "you", text: "What's Bitcoin doing today?" },
              { from: "mind", text: "BTC is up 3.2% in the last 24h. Sentiment is bullish. Want me to set a price alert at $72k?" },
            ].map((m, i) => (
              <div key={i} style={{
                display: "flex",
                justifyContent: m.from === "you" ? "flex-end" : "flex-start",
                marginBottom: "10px",
              }}>
                <div style={{
                  background: m.from === "you" ? "rgba(240,112,32,0.15)" : "rgba(255,255,255,0.06)",
                  border: `1px solid ${m.from === "you" ? "rgba(240,112,32,0.2)" : "rgba(255,255,255,0.07)"}`,
                  borderRadius: m.from === "you" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                  padding: "10px 14px",
                  maxWidth: "80%",
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.85)",
                  lineHeight: 1.5,
                }}>{m.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
