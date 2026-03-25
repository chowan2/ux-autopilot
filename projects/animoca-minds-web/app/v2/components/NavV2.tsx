"use client";
import { useState, useEffect } from "react";

export default function NavV2() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (!isMobile) setMenuOpen(false);
  }, [isMobile]);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(240,238,232,0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(30,48,112,0.1)" : "1px solid transparent",
      transition: "all 0.3s ease",
    }}>
      <div style={{
        maxWidth: 1400, margin: "0 auto",
        padding: "0 clamp(20px,4vw,80px)",
        height: 68,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* Logo */}
        <a href="/v2" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: "50%",
            background: "#1E3070",
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0,
          }}>
            <span style={{ color: "#F07020", fontWeight: 900, fontSize: 14 }}>A</span>
          </div>
          <span style={{ fontWeight: 800, fontSize: 15, color: "#1E3070", letterSpacing: "-0.02em" }}>Animoca Minds</span>
        </a>

        {/* Desktop links */}
        {!isMobile && (
          <div style={{ display: "flex", gap: 36 }}>
            {["Product", "Use cases", "Pricing", "About"].map(l => (
              <a key={l} href="#" style={{
                fontSize: 14, fontWeight: 500, color: "rgba(30,48,112,0.6)",
                textDecoration: "none", transition: "color 0.2s",
              }}
                onMouseOver={e => (e.currentTarget.style.color = "#1E3070")}
                onMouseOut={e => (e.currentTarget.style.color = "rgba(30,48,112,0.6)")}
              >{l}</a>
            ))}
          </div>
        )}

        {/* Right side */}
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {!isMobile && (
            <>
              <a href="#" style={{
                fontSize: 13, fontWeight: 600, color: "#1E3070",
                textDecoration: "none", padding: "9px 20px",
                border: "1.5px solid rgba(30,48,112,0.25)", borderRadius: 9999,
              }}>Log in</a>
              <a href="#" style={{
                fontSize: 13, fontWeight: 700, color: "#fff",
                textDecoration: "none", padding: "9px 22px",
                background: "#F07020", borderRadius: 9999,
              }}>Get started free</a>
            </>
          )}

          {/* Hamburger — mobile only */}
          {isMobile && (
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              style={{ background: "none", border: "none", color: "#1E3070", padding: "4px", lineHeight: 0 }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                {menuOpen
                  ? <><path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></>
                  : <><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></>}
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Mobile dropdown */}
      {isMobile && menuOpen && (
        <div style={{
          background: "rgba(240,238,232,0.98)", backdropFilter: "blur(16px)",
          borderTop: "1px solid rgba(30,48,112,0.08)",
          padding: "16px clamp(20px,5vw,80px) 28px",
        }}>
          {["Product", "Use cases", "Pricing", "About"].map(l => (
            <a key={l} href="#" onClick={() => setMenuOpen(false)} style={{
              display: "block", padding: "14px 0",
              color: "rgba(30,48,112,0.7)", textDecoration: "none",
              fontSize: "18px", fontWeight: 700, letterSpacing: "-0.01em",
              borderBottom: "1px solid rgba(30,48,112,0.08)",
            }}>{l}</a>
          ))}
          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
            <a href="#" onClick={() => setMenuOpen(false)} style={{
              fontSize: 14, fontWeight: 600, color: "#1E3070",
              textDecoration: "none", padding: "12px 24px",
              border: "1.5px solid rgba(30,48,112,0.25)", borderRadius: 9999,
            }}>Log in</a>
            <a href="#" onClick={() => setMenuOpen(false)} style={{
              fontSize: 14, fontWeight: 700, color: "#fff",
              textDecoration: "none", padding: "12px 24px",
              background: "#F07020", borderRadius: 9999,
            }}>Get started free</a>
          </div>
        </div>
      )}
    </nav>
  );
}
