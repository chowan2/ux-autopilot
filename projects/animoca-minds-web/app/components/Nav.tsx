"use client";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { useTheme } from "./ThemeProvider";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Close menu when resizing to desktop
  useEffect(() => {
    if (!isMobile) setMenuOpen(false);
  }, [isMobile]);

  return (
    <nav
      aria-label="Main navigation"
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 100,
        transition: "background 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease",
        background: scrolled ? "var(--bg-nav)" : "transparent",
        borderBottom: scrolled ? "1px solid var(--border-nav)" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
      }}
    >
      <div
        className="container"
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "72px" }}
      >
        {/* Logo */}
        <a href="/" aria-label="Animoca Minds home" style={{ textDecoration: "none", display: "flex", alignItems: "center" }}>
          <Logo height={26} style={{ color: "var(--text-primary)" }} />
        </a>

        {/* Desktop links */}
        {!isMobile && (
          <div style={{ display: "flex", gap: "40px" }}>
            {[["How it works", "#how-it-works"], ["Use cases", "#use-cases"], ["FAQ", "#faq"]].map(([label, href]) => (
              <a key={label} href={href} style={{
                color: "var(--text-secondary)", textDecoration: "none",
                fontSize: "14px", fontWeight: 500, transition: "color 0.2s",
              }}
                onMouseOver={e => (e.currentTarget.style.color = "var(--text-primary)")}
                onMouseOut={e => (e.currentTarget.style.color = "var(--text-secondary)")}
              >{label}</a>
            ))}
          </div>
        )}

        {/* Right side */}
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          {/* Theme toggle — always visible */}
          <button
            onClick={toggle}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            style={{
              background: "var(--bg-card)", border: "1px solid var(--border)",
              borderRadius: "9999px", width: "38px", height: "38px",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "var(--text-primary)", transition: "background 0.2s",
              flexShrink: 0,
            }}
          >
            {theme === "dark" ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            )}
          </button>

          {/* Desktop CTAs */}
          {!isMobile && (
            <>
              <a href="#login" className="btn-outline" style={{ padding: "10px 24px", fontSize: "13px" }}>Log in</a>
              <a href="#get-started" className="btn-primary" style={{ padding: "10px 24px", fontSize: "13px" }}>Get started</a>
            </>
          )}

          {/* Hamburger — mobile only */}
          {isMobile && (
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              style={{ background: "none", border: "none", color: "var(--text-primary)", padding: "4px", lineHeight: 0 }}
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
          background: "var(--bg-nav)", backdropFilter: "blur(20px)",
          borderTop: "1px solid var(--border-nav)",
          padding: "16px clamp(20px,5vw,96px) 28px",
        }}>
          {[["How it works", "#how-it-works"], ["Use cases", "#use-cases"], ["FAQ", "#faq"]].map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)} style={{
              display: "block", padding: "14px 0",
              color: "var(--text-secondary)", textDecoration: "none",
              fontSize: "18px", fontWeight: 700, letterSpacing: "-0.01em",
              borderBottom: "1px solid var(--border)",
            }}>{label}</a>
          ))}
          <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
            <a href="#login" className="btn-outline" style={{ padding: "12px 24px", fontSize: "14px" }} onClick={() => setMenuOpen(false)}>Log in</a>
            <a href="#get-started" className="btn-primary" style={{ padding: "12px 24px", fontSize: "14px" }} onClick={() => setMenuOpen(false)}>Get started</a>
          </div>
        </div>
      )}
    </nav>
  );
}
