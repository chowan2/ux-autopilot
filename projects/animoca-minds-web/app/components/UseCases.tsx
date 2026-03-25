"use client";
import { useRef } from "react";

const cases = [
  {
    tag: "Finance",
    title: "Market\nResearch",
    body: "Track crypto markets, aggregate signal, and receive daily digests — distilled from thousands of sources.",
    accent: "#F07020",
    bg: "linear-gradient(135deg, rgba(240,112,32,0.12) 0%, rgba(240,112,32,0.03) 100%)",
    border: "rgba(240,112,32,0.2)",
  },
  {
    tag: "Discovery",
    title: "Web3\nScouting",
    body: "Discover emerging Web3 projects filtered by your criteria. Surface only what's worth your attention.",
    accent: "#8A96BC",
    bg: "linear-gradient(135deg, rgba(138,150,188,0.1) 0%, rgba(74,94,160,0.04) 100%)",
    border: "rgba(138,150,188,0.15)",
  },
  {
    tag: "Trading",
    title: "Trade\nExecution",
    body: "Your Mind doesn't just analyze — it executes trades via Superior Trade. Set rules, it acts.",
    accent: "#F07020",
    bg: "linear-gradient(135deg, rgba(30,48,112,0.5) 0%, rgba(7,9,15,0.2) 100%)",
    border: "rgba(74,94,160,0.25)",
  },
  {
    tag: "Productivity",
    title: "Daily\nBriefings",
    body: "Every morning your Mind delivers a curated briefing to Telegram — markets, tasks, alerts.",
    accent: "#8A96BC",
    bg: "linear-gradient(135deg, rgba(74,94,160,0.15) 0%, transparent 100%)",
    border: "rgba(74,94,160,0.2)",
  },
];

const personas = [
  {
    role: "DeFi Trader",
    body: "Positions tracked, alerts set, and budgets coordinated while every trade is tracked across platforms.",
  },
  {
    role: "Music Producer",
    body: "Licensing managed, royalty splits tracked, collaboration opportunities discovered across Web3 music platforms.",
  },
  {
    role: "Student",
    body: "Complex topics broken down, notes organized, exam prep done in half the time. Wish I had this freshman year.",
  },
  {
    role: "Game Designer",
    body: "I track every game economy I study. Token sinks, inflation rates, retention curves — patterns spotted instantly.",
  },
  {
    role: "Product Manager",
    body: "Now I surface what users say across community channels and forums, backed by real data.",
  },
  {
    role: "NFT Curator",
    body: "Collection metrics, creator history, and market trends — all organized so I can do my own research faster.",
  },
  {
    role: "Small Business Owner",
    body: "Invoices tracked, client emails drafted, schedule managed — like having an assistant without the overhead.",
  },
  {
    role: "Team Lead",
    body: "Coordinating across three time zones used to be chaos. Now payouts are tracked and weekly reports write themselves.",
  },
  {
    role: "Traveler",
    body: "Best flights found, itineraries planned, conversations translated on the go. Travel planning on autopilot.",
  },
  {
    role: "Content Creator",
    body: "Topic research, post scheduling, and analytics summarized. I spend more time creating, less time managing.",
  },
];

const row1 = personas.slice(0, 5);
const row2 = personas.slice(5);

export default function UseCases() {
  const trackRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    startX.current = e.pageX - (trackRef.current?.offsetLeft ?? 0);
    scrollLeft.current = trackRef.current?.scrollLeft ?? 0;
    if (trackRef.current) trackRef.current.style.cursor = "grabbing";
  };
  const onMouseUp = () => {
    isDragging.current = false;
    if (trackRef.current) trackRef.current.style.cursor = "grab";
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    trackRef.current.scrollLeft = scrollLeft.current - walk;
  };

  return (
    <section
      id="use-cases"
      aria-labelledby="usecases-heading"
      style={{
        padding: "clamp(80px,12vw,160px) 0",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div className="container" style={{ marginBottom: "clamp(40px,5vw,64px)" }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: "48px" }}>
          {/* Vertical label */}
          <div style={{
            writingMode: "vertical-rl",
            textOrientation: "mixed",
            transform: "rotate(180deg)",
            fontSize: "10px", fontWeight: 700, letterSpacing: "0.2em",
            textTransform: "uppercase", color: "rgba(255,255,255,0.2)",
            flexShrink: 0, paddingTop: "4px",
          }}>Skills</div>

          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px", flexWrap: "wrap" }}>
              <div className="overline">◈ What your Mind can do</div>
              <span style={{
                fontSize: "11px", color: "rgba(255,255,255,0.2)",
                fontStyle: "italic", letterSpacing: "0.05em",
              }}>マインドの能力</span>
            </div>
            <h2 id="usecases-heading" className="text-h1" style={{ color: "#fff", marginBottom: "20px" }}>
              Works for<br />
              <span className="text-gradient">every kind of person.</span>
            </h2>
            <p className="text-body-lg" style={{ maxWidth: "520px" }}>
              Your Mind adapts to how you work. Across roles and industries, it learns your
              workflow and handles the heavy lifting so you can focus on what matters.
            </p>
          </div>
        </div>
      </div>

      {/* Row 1 — scrolls left */}
      <div style={{ overflow: "hidden", paddingBottom: "12px" }}>
        <div className="carousel-track carousel-left">
          {[...row1, ...row1].map((p, i) => <Card key={`r1-${i}`} {...p} />)}
        </div>
      </div>

      {/* Row 2 — scrolls right */}
      <div style={{ overflow: "hidden", paddingTop: "12px", paddingBottom: "8px" }}>
        <div className="carousel-track carousel-right">
          {[...row2, ...row2].map((p, i) => <Card key={`r2-${i}`} {...p} />)}
        </div>
      </div>

      {/* Drag-to-scroll feature cards */}
      <div className="container" style={{ marginTop: "clamp(48px,7vw,96px)", marginBottom: "clamp(16px,2vw,32px)" }}>
        <div className="overline" style={{ marginBottom: "32px" }}>Use cases</div>
        <h3 className="text-h1" style={{ color: "#fff", marginBottom: "0" }}>
          One Mind.<br />Many roles.
        </h3>
      </div>

      <div
        ref={trackRef}
        onMouseDown={onMouseDown}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onMouseMove={onMouseMove}
        style={{
          display: "flex",
          gap: "16px",
          overflowX: "auto",
          scrollbarWidth: "none",
          paddingLeft: "clamp(24px,5vw,96px)",
          paddingRight: "clamp(24px,5vw,96px)",
          paddingBottom: "8px",
          cursor: "grab",
          userSelect: "none",
        }}
      >
        {cases.map((c) => (
          <article
            key={c.title}
            style={{
              flexShrink: 0,
              width: "clamp(260px,28vw,360px)",
              minHeight: "340px",
              background: c.bg,
              border: `1px solid ${c.border}`,
              borderRadius: "24px",
              padding: "clamp(24px,3vw,40px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1)",
            }}
            onMouseOver={e => (e.currentTarget.style.transform = "translateY(-6px)")}
            onMouseOut={e => (e.currentTarget.style.transform = "none")}
          >
            <div>
              <span style={{
                fontSize: "10px", fontWeight: 700, letterSpacing: "0.15em",
                textTransform: "uppercase", color: c.accent,
                display: "block", marginBottom: "32px",
              }}>{c.tag}</span>
              <h3 style={{
                fontSize: "clamp(28px,3vw,40px)", fontWeight: 800,
                lineHeight: 1.05, letterSpacing: "-0.025em",
                color: "#fff", whiteSpace: "pre-line",
                marginBottom: "20px",
              }}>{c.title}</h3>
              <p className="text-body">{c.body}</p>
            </div>
            <div style={{
              width: "40px", height: "40px", borderRadius: "50%",
              border: `1px solid ${c.accent}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: c.accent, fontSize: "18px", marginTop: "32px",
            }}>→</div>
          </article>
        ))}
      </div>

      <style>{`
        ::-webkit-scrollbar { display: none; }
        .carousel-track {
          display: flex;
          gap: 12px;
          width: max-content;
        }
        .carousel-left {
          animation: scroll-left 30s linear infinite;
        }
        .carousel-right {
          animation: scroll-right 35s linear infinite;
        }
        .carousel-track:hover {
          animation-play-state: paused;
        }
        @keyframes scroll-left {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}

function Card({ role, body }: { role: string; body: string }) {
  return (
    <article
      style={{
        flexShrink: 0,
        width: "clamp(220px,22vw,300px)",
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "12px",
        padding: "24px",
        transition: "border-color 0.2s, background 0.2s",
      }}
      onMouseOver={e => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.14)";
        (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
      }}
      onMouseOut={e => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
        (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)";
      }}
    >
      <h3 style={{
        fontSize: "13px", fontWeight: 700,
        color: "#8A96BC",
        marginBottom: "12px",
        fontFamily: "monospace",
        letterSpacing: "0.02em",
      }}>{role}</h3>
      <p style={{
        fontSize: "13px", lineHeight: 1.65,
        color: "rgba(255,255,255,0.45)",
      }}>{body}</p>
    </article>
  );
}
