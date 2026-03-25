"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";

export default function Hero() {
  const orbRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  // Parallax on scroll
  useEffect(() => {
    const onScroll = () => {
      if (!orbRef.current) return;
      const y = window.scrollY;
      orbRef.current.style.transform = `translateY(${y * 0.25}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Subtle mouse-tracking tilt on orb
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || !orbRef.current) return;
    const onMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const dx = (e.clientX / innerWidth - 0.5) * 20;
      const dy = (e.clientY / innerHeight - 0.5) * 20;
      if (orbRef.current) {
        orbRef.current.style.transform += ` rotateX(${-dy}deg) rotateY(${dx}deg)`;
      }
    };
    hero.addEventListener("mousemove", onMove);
    return () => hero.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-heading"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: "120px",
        paddingBottom: "80px",
      }}
    >
      {/* Background glow blobs */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: 0, overflow: "hidden" }}>
        <div style={{
          position: "absolute", top: "-10%", right: "-5%",
          width: "700px", height: "700px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(30,48,112,0.6) 0%, transparent 70%)",
          filter: "blur(60px)",
        }} />
        <div style={{
          position: "absolute", bottom: "0%", left: "-10%",
          width: "500px", height: "500px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(240,112,32,0.08) 0%, transparent 70%)",
          filter: "blur(60px)",
        }} />
      </div>

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(40px,6vw,120px)",
          alignItems: "center",
        }}>
          {/* Left — copy */}
          <div>
            <div className="overline">Your personal AI assistant</div>

            <h1
              id="hero-heading"
              className="text-display"
              style={{ color: "#fff", marginBottom: "32px" }}
            >
              Your AI<br />
              helper that<br />
              <span className="text-gradient">never sleeps.</span>
            </h1>

            <p className="text-body-lg" style={{ maxWidth: "420px", marginBottom: "48px" }}>
              Meet your Mind — a personal AI assistant that handles research,
              reminders, and tasks for you. Just chat with it like a friend.
              No tech skills needed.
            </p>

            <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center" }}>
              <a href="#get-started" className="btn-primary">
                Get your free Mind
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2.5 7h9M7.5 3.5L11 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="#how-it-works" className="btn-outline">See how it works</a>
            </div>

            {/* Stats */}
            <div style={{
              display: "flex", gap: "40px", marginTop: "48px",
              paddingTop: "32px",
              borderTop: "1px solid rgba(255,255,255,0.07)",
            }}>
              {[["2 min", "To get started"], ["24/7", "Always working"], ["0", "Tech skills needed"]].map(([val, lbl]) => (
                <div key={lbl}>
                  <div style={{ fontSize: "clamp(20px,2.5vw,30px)", fontWeight: 800, letterSpacing: "-0.03em", color: "#fff" }}>{val}</div>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)", marginTop: "4px", letterSpacing: "0.05em" }}>{lbl}</div>
                </div>
              ))}
            </div>

            {/* Integrations */}
            <div style={{ marginTop: "40px" }}>
              <p style={{
                fontSize: "10px", fontWeight: 700, letterSpacing: "0.15em",
                textTransform: "uppercase", color: "rgba(255,255,255,0.2)",
                marginBottom: "14px",
              }}>Integrations</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {[
                  { name: "Telegram", icon: "✈" },
                  { name: "Discord", icon: "🎮" },
                  { name: "Slack", icon: "✦" },
                  { name: "Gmail", icon: "M" },
                  { name: "Google Calendar", icon: "📅" },
                  { name: "GitHub", icon: "⬡" },
                  { name: "Nansen", icon: "◈" },
                  { name: "Dune", icon: "◐" },
                  { name: "Coinglass", icon: "◆" },
                  { name: "Perplexity", icon: "✳" },
                  { name: "OpenRouter", icon: "◁" },
                  { name: "Spotify", icon: "◉" },
                ].map(({ name, icon }) => (
                  <div key={name} style={{
                    display: "flex", alignItems: "center", gap: "6px",
                    padding: "5px 10px",
                    borderRadius: "6px",
                    border: "1px solid rgba(255,255,255,0.07)",
                    background: "rgba(255,255,255,0.03)",
                    fontSize: "12px", fontWeight: 500,
                    color: "rgba(255,255,255,0.45)",
                    whiteSpace: "nowrap",
                  }}>
                    <span style={{ fontSize: "11px" }}>{icon}</span>
                    {name}
                  </div>
                ))}
                <div style={{
                  display: "flex", alignItems: "center",
                  padding: "5px 10px",
                  fontSize: "12px", fontWeight: 500,
                  color: "rgba(255,255,255,0.25)",
                }}>+ more</div>
              </div>
            </div>
          </div>

          {/* Right — Mascot */}
          <div
            aria-hidden="true"
            style={{ display: "flex", justifyContent: "center", alignItems: "center", position: "relative", minHeight: "520px" }}
          >
            {/* Ambient glow behind mascot */}
            <div style={{
              position: "absolute",
              width: "70%", height: "50%",
              bottom: "10%",
              borderRadius: "50%",
              background: "radial-gradient(ellipse, rgba(30,48,112,0.6) 0%, transparent 70%)",
              filter: "blur(40px)",
              zIndex: 0,
            }} />

            <div ref={orbRef} style={{
              animation: "orb-float 6s ease-in-out infinite",
              willChange: "transform",
              position: "relative",
              zIndex: 1,
            }}>
              <Image
                src="/mascot.png"
                alt="Animoca Minds mascot"
                width={460}
                height={460}
                priority
                style={{ objectFit: "contain", filter: "drop-shadow(0 20px 60px rgba(30,48,112,0.5)) drop-shadow(0 0 40px rgba(240,112,32,0.1))" }}
              />
            </div>

            {/* Floating status badge */}
            <div style={{
              position: "absolute", bottom: "-40px", left: "50%",
              transform: "translateX(-50%)",
              background: "rgba(7,9,15,0.85)",
              border: "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(16px)",
              borderRadius: "9999px",
              padding: "8px 20px",
              whiteSpace: "nowrap",
              fontSize: "11px", fontWeight: 700,
              color: "rgba(255,255,255,0.75)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              zIndex: 2,
            }}>
              <span style={{ color: "#22c55e", marginRight: "8px" }}>●</span>
              Mind active
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: "40px", left: "50%",
        transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: "8px",
        zIndex: 2,
      }}>
        <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.25)", letterSpacing: "0.12em", textTransform: "uppercase" }}>Scroll</span>
        <div style={{
          width: "1px", height: "48px",
          background: "linear-gradient(to bottom, rgba(255,255,255,0.25), transparent)",
        }} />
      </div>

      <style>{`
        @keyframes orb-float {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(-16px); }
        }
        @keyframes ring-spin-1 {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes ring-spin-2 {
          from { transform: rotateX(72deg) rotateZ(0deg); }
          to   { transform: rotateX(72deg) rotateZ(360deg); }
        }
      `}</style>
    </section>
  );
}
