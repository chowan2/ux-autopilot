"use client";
import { useEffect } from "react";
import { ThemeProvider } from "./ThemeProvider";

export default function Providers({ children }: { children: React.ReactNode }) {
  // Cursor glow
  useEffect(() => {
    const glow = document.getElementById("cursor-glow");
    if (!glow) return;
    const onMove = (e: MouseEvent) => {
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Scroll-reveal: add .visible to elements with .fade-up when in view
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".fade-up");
    if (!els.length) return;
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <ThemeProvider>
      <div id="cursor-glow" aria-hidden="true" />
      {children}
    </ThemeProvider>
  );
}
