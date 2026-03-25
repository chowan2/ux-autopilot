"use client";
import { useState } from "react";

const faqs = [
  {
    q: "What is Animoca Minds?",
    a: "Animoca Minds is a decentralized AI platform launched in February 2026 by Animoca Brands and Ethoswarm. It lets you create and manage persistent AI agents — called Minds — that research, analyze, and act on your behalf without any coding required.",
  },
  {
    q: "Do I need technical skills?",
    a: "No. Animoca Minds is designed for non-technical users. Interact via Telegram, email, or the web. No coding, no servers, no hardware to manage.",
  },
  {
    q: "How does Telegram linking work?",
    a: "During setup, you link your Telegram account in a few clicks. Your Mind then operates as a contact in Telegram — message it, ask questions, receive updates directly in your existing chats.",
  },
  {
    q: "Can my Mind execute trades?",
    a: "Yes. Each Mind can be equipped with a blockchain wallet. Through the Superior Trade integration, Minds can execute trades autonomously based on rules you define.",
  },
  {
    q: "Does memory persist across platforms?",
    a: "Yes. A conversation started on the web continues seamlessly on Telegram. Your Mind maintains unified memory across all channels — context never resets.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      style={{
        padding: "clamp(80px,12vw,160px) 0",
        borderTop: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map(f => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />

      <div className="container">
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 2fr",
          gap: "clamp(48px,7vw,120px)",
          alignItems: "start",
        }}>
          {/* Left sticky label */}
          <div style={{ position: "sticky", top: "100px" }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "20px" }}>
              {/* Vertical label */}
              <div style={{
                writingMode: "vertical-rl",
                textOrientation: "mixed",
                transform: "rotate(180deg)",
                fontSize: "10px", fontWeight: 700, letterSpacing: "0.2em",
                textTransform: "uppercase", color: "rgba(255,255,255,0.2)",
                flexShrink: 0, paddingTop: "4px",
              }}>Help</div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px", flexWrap: "wrap" }}>
                  <div className="overline">FAQ</div>
                  <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.2)", fontStyle: "italic", letterSpacing: "0.05em" }}>よくある質問</span>
                </div>
            <h2 id="faq-heading" className="text-h2" style={{ color: "#fff" }}>
              Common<br />questions.
            </h2>
              </div>
            </div>
          </div>

          {/* Right accordion */}
          <div>
            {faqs.map((f, i) => (
              <div
                key={i}
                style={{
                  borderBottom: "1px solid rgba(255,255,255,0.07)",
                  transition: "border-color 0.2s",
                }}
              >
                <button
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? null : i)}
                  style={{
                    width: "100%", display: "flex", justifyContent: "space-between",
                    alignItems: "center", gap: "24px",
                    padding: "28px 0",
                    background: "none", border: "none", cursor: "pointer",
                    textAlign: "left", fontFamily: "inherit",
                  }}
                >
                  <span style={{
                    fontSize: "clamp(16px,1.5vw,20px)", fontWeight: 700,
                    color: open === i ? "#fff" : "rgba(255,255,255,0.7)",
                    letterSpacing: "-0.01em",
                    transition: "color 0.2s",
                  }}>{f.q}</span>
                  <span aria-hidden="true" style={{
                    flexShrink: 0, width: "32px", height: "32px",
                    borderRadius: "50%",
                    border: `1px solid ${open === i ? "#F07020" : "rgba(255,255,255,0.1)"}`,
                    color: open === i ? "#F07020" : "rgba(255,255,255,0.4)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "18px", transition: "all 0.25s",
                    transform: open === i ? "rotate(45deg)" : "none",
                  }}>+</span>
                </button>

                <div style={{
                  maxHeight: open === i ? "300px" : "0",
                  overflow: "hidden",
                  transition: "max-height 0.4s cubic-bezier(0.16,1,0.3,1)",
                }}>
                  <p className="text-body" style={{ paddingBottom: "28px", maxWidth: "560px" }}>{f.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
