"use client";

const features = [
  {
    num: "01",
    title: "It remembers everything",
    body: "Tell your Mind something once and it never forgets. Your preferences, your tasks, your history — all saved so you never have to repeat yourself.",
  },
  {
    num: "02",
    title: "Works while you sleep",
    body: "Your Mind runs in the background 24/7. It watches for updates, sends you summaries, and gets things done — even when you're offline.",
  },
  {
    num: "03",
    title: "Talk to it naturally",
    body: "No menus, no complicated settings. Just type what you need in plain language — like texting a really smart friend who gets things done.",
  },
  {
    num: "04",
    title: "Connects your apps",
    body: "Your Mind works with the apps you already use — Telegram, Gmail, Spotify, and more. It brings everything together so you don't have to.",
  },
];

export default function WhatIsAMind() {
  return (
    <section
      id="what-is-a-mind"
      aria-labelledby="what-heading"
      style={{ padding: "clamp(80px,12vw,160px) 0", position: "relative", overflow: "hidden" }}
    >
      {/* Subtle background accent */}
      <div aria-hidden="true" style={{
        position: "absolute", top: "20%", right: "-20%",
        width: "600px", height: "600px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(30,48,112,0.35) 0%, transparent 70%)",
        filter: "blur(80px)", zIndex: 0,
      }} />

      <div className="container">
        {/* Top row */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(40px,6vw,120px)",
          alignItems: "end",
          marginBottom: "clamp(60px,8vw,100px)",
        }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "32px" }}>
            {/* Vertical label */}
            <div style={{
              writingMode: "vertical-rl",
              textOrientation: "mixed",
              transform: "rotate(180deg)",
              fontSize: "10px", fontWeight: 700, letterSpacing: "0.2em",
              textTransform: "uppercase", color: "rgba(255,255,255,0.2)",
              flexShrink: 0, paddingTop: "4px",
            }}>About</div>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px", flexWrap: "wrap" }}>
                <div className="overline">What is a Mind?</div>
                <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.2)", fontStyle: "italic", letterSpacing: "0.05em" }}>マインドとは？</span>
              </div>
              <h2 id="what-heading" className="text-h1" style={{ color: "#fff" }}>
                Like having a<br />
                <span className="text-gradient">personal assistant.</span>
              </h2>
            </div>
          </div>
          <div>
            <p className="text-body-lg" style={{ maxWidth: "420px" }}>
              A Mind is your own AI helper that lives in the cloud. Think of it like
              hiring a super-smart assistant — except it works for free, never takes
              a day off, and you set it up in under 2 minutes.
            </p>
          </div>
        </div>

        {/* Feature grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "2px",
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.05)",
          borderRadius: "24px",
          overflow: "hidden",
        }}>
          {features.map((f) => (
            <article key={f.num} className="glass" style={{
              padding: "clamp(28px,4vw,48px)",
              borderRadius: 0,
              transition: "background 0.3s",
              cursor: "default",
            }}
              onMouseOver={e => (e.currentTarget.style.background = "rgba(255,255,255,0.06)")}
              onMouseOut={e => (e.currentTarget.style.background = "rgba(255,255,255,0.03)")}
            >
              <span style={{
                fontSize: "11px", fontWeight: 700,
                color: "#F07020",
                letterSpacing: "0.12em",
                display: "block", marginBottom: "24px",
              }}>{f.num}</span>
              <h3 className="text-h3" style={{ color: "#fff", marginBottom: "16px" }}>{f.title}</h3>
              <p className="text-body" style={{ maxWidth: "280px" }}>{f.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
