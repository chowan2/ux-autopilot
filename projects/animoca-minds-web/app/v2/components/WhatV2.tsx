"use client";
const features = [
  { num: "01", title: "It remembers everything", body: "Tell it once — it never forgets your preferences, tasks, or history." },
  { num: "02", title: "Works while you sleep", body: "Runs 24/7 in the cloud. Watches, summarises, acts — even when you're offline." },
  { num: "03", title: "Just talk to it", body: "No menus or settings. Type what you need in plain language, like texting a friend." },
  { num: "04", title: "Connects your apps", body: "Works with Telegram, Gmail, Spotify and more. One place for everything." },
];

export default function WhatV2() {
  return (
    <section style={{ background: "#F0EEE8", padding: "clamp(80px,10vw,140px) clamp(20px,4vw,80px)" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>

        {/* Header */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr",
          gap: "clamp(32px,5vw,96px)", alignItems: "end",
          marginBottom: "clamp(48px,6vw,96px)",
          borderBottom: "1px solid rgba(30,48,112,0.1)",
          paddingBottom: "clamp(32px,4vw,64px)",
        }}>
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#F07020", marginBottom: 20 }}>
              What is a Mind?
            </p>
            <h2 style={{
              fontSize: "clamp(40px,5.5vw,80px)", fontWeight: 900,
              letterSpacing: "-0.035em", lineHeight: 0.95, color: "#1E3070",
            }}>
              Like having a<br />personal assistant.
            </h2>
          </div>
          <p style={{ fontSize: "clamp(15px,1.3vw,18px)", lineHeight: 1.75, color: "rgba(30,48,112,0.6)", maxWidth: 400 }}>
            A Mind is your own AI helper that lives in the cloud. Set it up in
            under 2 minutes — no tech skills needed. It works like a really smart
            friend who never takes a day off.
          </p>
        </div>

        {/* Feature grid — alternating cream/navy */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 2 }}>
          {features.map((f, i) => (
            <div key={f.num} style={{
              background: i % 2 === 0 ? "#1E3070" : "#F07020",
              padding: "clamp(28px,3vw,48px)",
              borderRadius: i === 0 ? "20px 0 0 20px" : i === 3 ? "0 20px 20px 0" : 0,
              display: "flex", flexDirection: "column", gap: 20,
              minHeight: 280,
            }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.4)", letterSpacing: "0.15em" }}>{f.num}</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: "clamp(16px,1.6vw,22px)", fontWeight: 800, color: "#fff", lineHeight: 1.2, marginBottom: 16, letterSpacing: "-0.015em" }}>{f.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(255,255,255,0.7)" }}>{f.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
