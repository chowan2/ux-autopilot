"use client";

export default function GetStarted() {
  return (
    <section
      id="get-started"
      aria-labelledby="getstarted-heading"
      style={{
        padding: "clamp(80px,12vw,160px) 0",
        borderTop: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div className="container">
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(48px,7vw,120px)",
          alignItems: "start",
        }}>
          {/* Left */}
          <div>
            <div className="overline">Get started</div>
            <h2
              id="getstarted-heading"
              className="text-h1"
              style={{ color: "#fff", marginBottom: "24px" }}
            >
              Awaken your<br />
              first Mind<br />
              <span className="text-gradient">today.</span>
            </h2>
            <p className="text-body-lg" style={{ marginBottom: "40px", maxWidth: "380px" }}>
              No credit card. No technical skills. Up and running in under
              five minutes.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {["Create account", "Set Mind's role", "Link Telegram", "Let it work"].map((step, i) => (
                <div key={step} style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <div style={{
                    width: "32px", height: "32px", borderRadius: "50%",
                    border: "1px solid rgba(240,112,32,0.3)",
                    background: "rgba(240,112,32,0.06)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "12px", fontWeight: 700, color: "#F07020",
                    flexShrink: 0,
                  }}>{String(i + 1).padStart(2, "0")}</div>
                  <span style={{ fontSize: "15px", fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div
            id="login"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "28px",
              padding: "clamp(32px,4vw,52px)",
            }}
          >
            <h3 className="text-h3" style={{ color: "#fff", marginBottom: "32px" }}>
              Create your account
            </h3>

            <form onSubmit={e => e.preventDefault()} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {[
                { id: "email", label: "Email address", type: "email", placeholder: "you@example.com" },
                { id: "password", label: "Password", type: "password", placeholder: "Choose a strong password" },
              ].map(({ id, label, type, placeholder }) => (
                <div key={id}>
                  <label htmlFor={id} style={{
                    display: "block", fontSize: "11px", fontWeight: 700,
                    letterSpacing: "0.1em", textTransform: "uppercase",
                    color: "rgba(255,255,255,0.35)", marginBottom: "8px",
                  }}>{label}</label>
                  <input
                    id={id} type={type} placeholder={placeholder}
                    style={{
                      width: "100%", padding: "14px 18px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "12px", color: "#fff",
                      fontSize: "15px", fontFamily: "inherit",
                      outline: "none", transition: "border-color 0.2s, box-shadow 0.2s",
                    }}
                    onFocus={e => {
                      e.target.style.borderColor = "rgba(240,112,32,0.5)";
                      e.target.style.boxShadow = "0 0 0 3px rgba(240,112,32,0.08)";
                    }}
                    onBlur={e => {
                      e.target.style.borderColor = "rgba(255,255,255,0.1)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>
              ))}

              <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: "8px" }}>
                Awaken my Mind
              </button>
            </form>

            <div style={{
              display: "flex", alignItems: "center", gap: "16px", margin: "24px 0",
            }}>
              <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.07)" }} />
              <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.25)" }}>or</span>
              <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.07)" }} />
            </div>

            <button
              type="button" className="btn-outline"
              style={{ width: "100%", justifyContent: "center" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Connect Wallet
            </button>

            <p style={{ textAlign: "center", marginTop: "20px", fontSize: "13px", color: "rgba(255,255,255,0.25)" }}>
              Already have an account?{" "}
              <a href="#login" style={{ color: "#F07020", textDecoration: "none", fontWeight: 600 }}>Log in</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
