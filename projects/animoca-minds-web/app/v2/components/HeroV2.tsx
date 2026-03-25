"use client";

export default function HeroV2() {
  return (
    <section style={{
      minHeight: "100vh",
      background: "#F0EEE8",
      paddingTop: 68,
      display: "flex", flexDirection: "column",
    }}>
      {/* Top label bar */}
      <div style={{
        borderBottom: "1px solid rgba(30,48,112,0.1)",
        padding: "14px clamp(20px,4vw,80px)",
        display: "flex", gap: 24, maxWidth: 1400, margin: "0 auto", width: "100%",
      }}>
        {["Life Integration", "Personal AI", "No Code Needed"].map(t => (
          <span key={t} style={{ fontSize: 11, fontWeight: 600, color: "rgba(30,48,112,0.45)", letterSpacing: "0.08em" }}>{t}</span>
        ))}
      </div>

      {/* Main hero grid */}
      <div style={{
        flex: 1,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        maxWidth: 1400, margin: "0 auto", width: "100%",
        padding: "0 clamp(20px,4vw,80px)",
      }}>
        {/* Left */}
        <div style={{
          borderRight: "1px solid rgba(30,48,112,0.1)",
          paddingRight: "clamp(32px,5vw,96px)",
          paddingTop: "clamp(48px,7vw,96px)",
          paddingBottom: "clamp(48px,7vw,96px)",
          display: "flex", flexDirection: "column", justifyContent: "space-between",
        }}>
          <div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "#1E3070", color: "#F07020",
              fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
              textTransform: "uppercase", padding: "6px 14px", borderRadius: 9999,
              marginBottom: 40,
            }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
              Now live — February 2026
            </div>

            <h1 style={{
              fontSize: "clamp(52px,8vw,120px)",
              fontWeight: 900,
              lineHeight: 0.9,
              letterSpacing: "-0.04em",
              color: "#1E3070",
              marginBottom: 40,
            }}>
              Designed<br />
              Around<br />
              <span style={{ color: "#F07020" }}>People.</span>
            </h1>

            <p style={{
              fontSize: "clamp(15px,1.4vw,18px)", lineHeight: 1.7,
              color: "rgba(30,48,112,0.6)", maxWidth: 400, marginBottom: 48,
            }}>
              We craft AI agents that blend seamlessly into everyday life,
              making complex technology feel like second nature.
            </p>

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href="#" style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                background: "#F07020", color: "#fff",
                fontSize: 15, fontWeight: 700, padding: "16px 36px",
                borderRadius: 9999, textDecoration: "none",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
                onMouseOver={e => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 32px rgba(240,112,32,0.35)";
                }}
                onMouseOut={e => {
                  (e.currentTarget as HTMLElement).style.transform = "";
                  (e.currentTarget as HTMLElement).style.boxShadow = "";
                }}
              >
                Get your Mind free →
              </a>
              <a href="#" style={{
                display: "inline-flex", alignItems: "center",
                fontSize: 15, fontWeight: 600, color: "#1E3070",
                textDecoration: "none", padding: "16px 28px",
                border: "1.5px solid rgba(30,48,112,0.2)", borderRadius: 9999,
                transition: "border-color 0.2s",
              }}>See how it works</a>
            </div>
          </div>

          {/* Bottom stats row */}
          <div style={{
            display: "flex", gap: 40, paddingTop: 40,
            borderTop: "1px solid rgba(30,48,112,0.1)",
            marginTop: 64,
          }}>
            {[["2 min", "To set up"], ["24 / 7", "Always working"], ["0", "Tech skills"]].map(([v, l]) => (
              <div key={l}>
                <div style={{ fontSize: "clamp(24px,3vw,40px)", fontWeight: 900, color: "#1E3070", letterSpacing: "-0.03em" }}>{v}</div>
                <div style={{ fontSize: 12, color: "rgba(30,48,112,0.4)", marginTop: 4, letterSpacing: "0.05em" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — editorial blocks */}
        <div style={{
          paddingLeft: "clamp(32px,5vw,96px)",
          paddingTop: "clamp(48px,7vw,96px)",
          paddingBottom: "clamp(48px,7vw,96px)",
          display: "flex", flexDirection: "column", gap: 20,
        }}>
          {/* Orange block */}
          <div style={{
            background: "#F07020", borderRadius: 20,
            padding: "clamp(28px,3vw,48px)",
            flex: 1,
            display: "flex", flexDirection: "column", justifyContent: "space-between",
          }}>
            <div style={{
              fontSize: 11, fontWeight: 700, letterSpacing: "0.15em",
              textTransform: "uppercase", color: "rgba(255,255,255,0.6)",
            }}>Daily Packaging, Daily Power</div>
            <div>
              <h2 style={{
                fontSize: "clamp(28px,3.5vw,52px)", fontWeight: 900,
                lineHeight: 1.0, letterSpacing: "-0.03em", color: "#fff",
                marginBottom: 16,
              }}>Your AI that<br />fits your day.</h2>
              <p style={{ fontSize: 14, lineHeight: 1.65, color: "rgba(255,255,255,0.8)", maxWidth: 320 }}>
                Like picking up a tool — intuitive, always at your fingertips,
                ready the moment you need it.
              </p>
            </div>
          </div>

          {/* Navy block */}
          <div style={{
            background: "#1E3070", borderRadius: 20,
            padding: "clamp(20px,2.5vw,36px)",
            display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20,
          }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", color: "#F07020", marginBottom: 10, textTransform: "uppercase" }}>Enterprise ready</div>
              <div style={{ fontSize: "clamp(22px,2.5vw,34px)", fontWeight: 900, color: "#fff", letterSpacing: "-0.025em", lineHeight: 1.1 }}>
                Scaling to<br />SMEs
              </div>
            </div>
            <div style={{
              width: 64, height: 64, borderRadius: "50%",
              border: "1.5px solid rgba(255,255,255,0.2)",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F07020" strokeWidth="1.5" strokeLinecap="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
