import { useState, useEffect, useRef } from "react";

/* ─── DESIGN SYSTEM ─── */
const T = {
  bg: "#06090D",
  bgCard: "#0D1117",
  bgCardHover: "#131A24",
  surface: "#161E2A",
  surfaceLight: "#1C2636",
  nvidia: "#76B900",
  nvidiaGlow: "rgba(118,185,0,0.15)",
  nvidiaDim: "rgba(118,185,0,0.06)",
  accent: "#00D4AA",
  accentDim: "rgba(0,212,170,0.08)",
  blue: "#3B82F6",
  blueDim: "rgba(59,130,246,0.08)",
  amber: "#F59E0B",
  amberDim: "rgba(245,158,11,0.06)",
  red: "#EF4444",
  purple: "#A855F7",
  white: "#F1F5F9",
  text: "#CBD5E1",
  muted: "#64748B",
  dim: "#334155",
  border: "rgba(255,255,255,0.06)",
  borderLight: "rgba(255,255,255,0.1)",
};

/* ─── ANIMATION HOOK ─── */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `all 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

/* ─── COMPONENTS ─── */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const links = [
    { label: "About", href: "#about" },
    { label: "Events", href: "#events" },
    { label: "Use Cases", href: "#usecases" },
    { label: "Agenda", href: "#agenda" },
    { label: "Partners", href: "#partners" },
  ];
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(6,9,13,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? `1px solid ${T.border}` : "1px solid transparent",
      transition: "all 0.4s ease",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 6, background: `linear-gradient(135deg, ${T.nvidia}, ${T.accent})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontWeight: 800, fontSize: 14, color: "#000", fontFamily: "monospace" }}>AI</span>
          </div>
          <span style={{ fontWeight: 700, fontSize: 15, color: T.white, letterSpacing: -0.3 }}>
            AI Production at Scale
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {links.map(l => (
            <a key={l.href} href={l.href} style={{
              padding: "6px 14px", borderRadius: 6, fontSize: 13, fontWeight: 500,
              color: T.text, textDecoration: "none",
              transition: "all 0.2s",
            }}
            onMouseEnter={e => { e.target.style.background = T.nvidiaDim; e.target.style.color = T.nvidia; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = T.text; }}
            >{l.label}</a>
          ))}
          <a href="#register" style={{
            marginLeft: 8, padding: "8px 20px", borderRadius: 8,
            background: T.nvidia, color: "#000", fontSize: 13, fontWeight: 700,
            textDecoration: "none", transition: "all 0.2s",
            boxShadow: `0 0 20px ${T.nvidiaGlow}`,
          }}
          onMouseEnter={e => e.target.style.transform = "translateY(-1px)"}
          onMouseLeave={e => e.target.style.transform = "translateY(0)"}
          >Register Now</a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  return (
    <section
      onMouseMove={e => {
        const r = e.currentTarget.getBoundingClientRect();
        setMousePos({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height });
      }}
      style={{
        position: "relative", minHeight: "100vh", display: "flex", alignItems: "center",
        overflow: "hidden", background: T.bg,
      }}
    >
      {/* Animated grid background */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `
          linear-gradient(${T.border} 1px, transparent 1px),
          linear-gradient(90deg, ${T.border} 1px, transparent 1px)
        `,
        backgroundSize: "80px 80px",
        maskImage: `radial-gradient(ellipse at ${mousePos.x * 100}% ${mousePos.y * 100}%, black 0%, transparent 70%)`,
        WebkitMaskImage: `radial-gradient(ellipse at ${mousePos.x * 100}% ${mousePos.y * 100}%, black 0%, transparent 70%)`,
        opacity: 0.6,
      }} />

      {/* Gradient orbs */}
      <div style={{
        position: "absolute", width: 800, height: 800, borderRadius: "50%",
        background: `radial-gradient(circle, ${T.nvidiaGlow} 0%, transparent 70%)`,
        top: "-20%", right: "-10%", filter: "blur(80px)",
        transform: `translate(${(mousePos.x - 0.5) * -40}px, ${(mousePos.y - 0.5) * -40}px)`,
        transition: "transform 0.3s ease-out",
      }} />
      <div style={{
        position: "absolute", width: 600, height: 600, borderRadius: "50%",
        background: `radial-gradient(circle, ${T.accentDim} 0%, transparent 70%)`,
        bottom: "-10%", left: "-5%", filter: "blur(60px)",
        opacity: 0.5,
      }} />

      <div style={{ position: "relative", maxWidth: 1200, margin: "0 auto", padding: "140px 32px 100px", width: "100%" }}>
        {/* Top badge */}
        <FadeIn>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "6px 16px 6px 8px", borderRadius: 100,
            background: T.nvidiaDim, border: `1px solid rgba(118,185,0,0.2)`,
            marginBottom: 28,
          }}>
            <span style={{
              padding: "2px 8px", borderRadius: 100, background: T.nvidia, color: "#000",
              fontSize: 10, fontWeight: 800, letterSpacing: 1, textTransform: "uppercase",
            }}>April 2026</span>
            <span style={{ fontSize: 13, color: T.nvidia, fontWeight: 500 }}>Jakarta, Indonesia</span>
          </div>
        </FadeIn>

        {/* Main headline */}
        <FadeIn delay={0.1}>
          <h1 style={{
            fontSize: "clamp(40px, 6vw, 76px)", fontWeight: 800,
            lineHeight: 1.05, letterSpacing: "-0.03em",
            color: T.white, margin: "0 0 24px", maxWidth: 900,
          }}>
            From AI Experiment{" "}
            <br />
            <span style={{
              background: `linear-gradient(135deg, ${T.nvidia}, ${T.accent})`,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              to AI Production
            </span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p style={{
            fontSize: "clamp(16px, 2vw, 20px)", color: T.text,
            lineHeight: 1.6, maxWidth: 620, margin: "0 0 40px",
            fontWeight: 400,
          }}>
            A two-part event series by <strong style={{ color: T.white }}>NVIDIA</strong>,{" "}
            <strong style={{ color: T.white }}>IONext</strong>,{" "}
            <strong style={{ color: T.white }}>ASRock Rack</strong> &{" "}
            <strong style={{ color: T.white }}>Festino</strong> — where Indonesia's enterprises and builders
            go from exploring AI use cases to running production workloads on local GPU infrastructure.
          </p>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 60 }}>
            <a href="#register" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "14px 32px", borderRadius: 12,
              background: T.nvidia, color: "#000", fontSize: 16, fontWeight: 700,
              textDecoration: "none", transition: "all 0.3s",
              boxShadow: `0 4px 30px ${T.nvidiaGlow}, 0 0 0 1px rgba(118,185,0,0.3)`,
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 40px rgba(118,185,0,0.3), 0 0 0 1px rgba(118,185,0,0.4)`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = `0 4px 30px ${T.nvidiaGlow}, 0 0 0 1px rgba(118,185,0,0.3)`; }}
            >
              Register for Free →
            </a>
            <a href="#events" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "14px 28px", borderRadius: 12,
              background: "transparent", color: T.text, fontSize: 16, fontWeight: 500,
              textDecoration: "none", transition: "all 0.2s",
              border: `1px solid ${T.borderLight}`,
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = T.nvidia; e.currentTarget.style.color = T.white; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = T.borderLight; e.currentTarget.style.color = T.text; }}
            >
              View Agenda
            </a>
          </div>
        </FadeIn>

        {/* Stats bar */}
        <FadeIn delay={0.4}>
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1,
            background: T.border, borderRadius: 16, overflow: "hidden",
            maxWidth: 740,
          }}>
            {[
              { n: "2", l: "Event Days", sub: "Week 2 & 3 April" },
              { n: "5", l: "AI Use Cases", sub: "Production-ready" },
              { n: "200+", l: "Attendees", sub: "Enterprise & builders" },
              { n: "Live", l: "GPU Access", sub: "L40S & RTX PRO" },
            ].map((s, i) => (
              <div key={i} style={{ padding: "20px 16px", background: T.bgCard, textAlign: "center" }}>
                <div style={{ fontSize: 24, fontWeight: 800, color: T.nvidia, fontFamily: "monospace" }}>{s.n}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: T.white, marginTop: 2 }}>{s.l}</div>
                <div style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>{s.sub}</div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* Bottom gradient fade */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: 200,
        background: `linear-gradient(to bottom, transparent, ${T.bg})`,
        pointerEvents: "none",
      }} />
    </section>
  );
}

function WhyAttend() {
  const reasons = [
    {
      icon: "⚡", title: "Same Accuracy. Faster. Cheaper.",
      desc: "See benchmarked proof: open models on local GPU deliver OCR parity, 2.7s vs 6.8–12s latency, and up to 70% cost savings versus cloud API.",
      tag: "Economics",
    },
    {
      icon: "🔧", title: "Hands-On, Not Just Talks",
      desc: "At the Core Event, you don't just watch — you get live GPU access on the IONext platform. Build your use case on real NVIDIA L40S and RTX PRO 6000 hardware.",
      tag: "Workshop",
    },
    {
      icon: "🏢", title: "Data Stays in Indonesia",
      desc: "Sovereign AI infrastructure means your data never leaves the country. Meet compliance requirements while getting cloud-grade performance at local cost.",
      tag: "Sovereignty",
    },
    {
      icon: "📐", title: "Leave with a Real Plan",
      desc: "Use the GPU sizing calculator to generate an architecture proposal, cost estimate, and ROI projection — the numbers you need for your CFO.",
      tag: "ROI",
    },
  ];
  return (
    <section id="about" style={{ padding: "120px 32px", background: T.bg, position: "relative" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ maxWidth: 640, marginBottom: 64 }}>
            <span style={{
              display: "inline-block", fontSize: 11, fontWeight: 700, letterSpacing: 2,
              color: T.nvidia, textTransform: "uppercase", marginBottom: 16,
              padding: "4px 12px", borderRadius: 4, background: T.nvidiaDim,
            }}>Why This Matters</span>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, color: T.white, lineHeight: 1.15, margin: "0 0 16px", letterSpacing: "-0.02em" }}>
              Indonesia's AI moment is now.{" "}
              <span style={{ color: T.muted }}>The question isn't if — it's where you run it.</span>
            </h2>
            <p style={{ fontSize: 16, color: T.text, lineHeight: 1.7, margin: 0 }}>
              IDC projects 33.6% CAGR for AI infrastructure in ASEAN. The enterprises that move from
              experiment to production first will define the market. This event shows you exactly how.
            </p>
          </div>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
          {reasons.map((r, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div
                style={{
                  padding: "28px 24px", borderRadius: 16,
                  background: T.bgCard, border: `1px solid ${T.border}`,
                  transition: "all 0.3s ease", cursor: "default",
                  height: "100%",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(118,185,0,0.25)"; e.currentTarget.style.background = T.bgCardHover; e.currentTarget.style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.background = T.bgCard; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div style={{ fontSize: 28, marginBottom: 16 }}>{r.icon}</div>
                <span style={{
                  fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase",
                  color: T.accent, marginBottom: 10, display: "block",
                }}>{r.tag}</span>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: T.white, margin: "0 0 10px", lineHeight: 1.3 }}>{r.title}</h3>
                <p style={{ fontSize: 14, color: T.text, lineHeight: 1.65, margin: 0 }}>{r.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function TwoEvents() {
  return (
    <section id="events" style={{ padding: "120px 32px", background: T.bg, position: "relative" }}>
      {/* Subtle top glow */}
      <div style={{
        position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
        width: 800, height: 2, background: `linear-gradient(90deg, transparent, ${T.nvidia}, transparent)`,
        opacity: 0.4,
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{
              display: "inline-block", fontSize: 11, fontWeight: 700, letterSpacing: 2,
              color: T.accent, textTransform: "uppercase", marginBottom: 16,
              padding: "4px 12px", borderRadius: 4, background: T.accentDim,
            }}>Two Events, One Journey</span>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, color: T.white, lineHeight: 1.15, margin: "0 0 16px", letterSpacing: "-0.02em" }}>
              From exploring use cases to building on live GPUs
            </h2>
            <p style={{ fontSize: 16, color: T.text, maxWidth: 580, margin: "0 auto", lineHeight: 1.7 }}>
              Week 2 you discover what's possible. Week 3 you build it yourself.
            </p>
          </div>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 24 }}>
          {/* Satellite Event */}
          <FadeIn delay={0.1}>
            <div style={{
              borderRadius: 20, overflow: "hidden",
              background: `linear-gradient(135deg, ${T.bgCard}, ${T.surface})`,
              border: `1px solid ${T.border}`,
              position: "relative",
            }}>
              <div style={{
                height: 4,
                background: `linear-gradient(90deg, ${T.nvidia}, ${T.accent})`,
              }} />
              <div style={{ padding: "32px 28px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: T.nvidiaDim, border: `1px solid rgba(118,185,0,0.2)`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 11, fontWeight: 800, color: T.nvidia, fontFamily: "monospace",
                  }}>W2</div>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.5, color: T.nvidia, textTransform: "uppercase" }}>Week 2 · April 2026</div>
                    <div style={{ fontSize: 20, fontWeight: 800, color: T.white }}>Satellite Event</div>
                  </div>
                </div>

                <p style={{ fontSize: 15, color: T.text, lineHeight: 1.65, margin: "0 0 20px" }}>
                  <strong style={{ color: T.white }}>Explore real production AI.</strong> See 5 live use cases
                  presented by Indonesia's leading AI companies — both the business ROI and the technical architecture.
                  Leave with a clear use case to bring to Week 3.
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                  {[
                    { l: "Venue", v: "Apple Entrepreneur Institute, Autograph Tower 51F" },
                    { l: "Time", v: "08:00 – 13:00 WIB" },
                    { l: "Capacity", v: "50–100 attendees" },
                    { l: "Format", v: "2 parallel tracks: Corporate & Builder" },
                  ].map((d, i) => (
                    <div key={i} style={{ display: "flex", gap: 8, fontSize: 13 }}>
                      <span style={{ color: T.muted, minWidth: 70, fontWeight: 600 }}>{d.l}</span>
                      <span style={{ color: T.text }}>{d.v}</span>
                    </div>
                  ))}
                </div>

                <div style={{
                  padding: "14px 16px", borderRadius: 10,
                  background: T.nvidiaDim, border: `1px solid rgba(118,185,0,0.12)`,
                }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: T.nvidia, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>You'll walk away with</div>
                  <div style={{ fontSize: 13, color: T.text, lineHeight: 1.6 }}>
                    A completed Workload ID Card mapping your AI use case — which doubles as your ticket to the Core Event.
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Core Event */}
          <FadeIn delay={0.2}>
            <div style={{
              borderRadius: 20, overflow: "hidden",
              background: `linear-gradient(135deg, ${T.bgCard}, ${T.surface})`,
              border: `1px solid rgba(59,130,246,0.15)`,
              position: "relative",
            }}>
              <div style={{
                height: 4,
                background: `linear-gradient(90deg, ${T.blue}, ${T.purple})`,
              }} />
              <div style={{ padding: "32px 28px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: T.blueDim, border: `1px solid rgba(59,130,246,0.2)`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 11, fontWeight: 800, color: T.blue, fontFamily: "monospace",
                  }}>W3</div>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.5, color: T.blue, textTransform: "uppercase" }}>Week 3 · April 2026</div>
                    <div style={{ fontSize: 20, fontWeight: 800, color: T.white }}>Core Event</div>
                  </div>
                </div>

                <p style={{ fontSize: 15, color: T.text, lineHeight: 1.65, margin: "0 0 20px" }}>
                  <strong style={{ color: T.white }}>Build it yourself on live GPUs.</strong> Get hands-on with
                  NVIDIA L40S and RTX PRO 6000 hardware through the IONext platform. Run inference,
                  size your infrastructure, and generate the cost proposal for your CFO.
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                  {[
                    { l: "Venue", v: "PosBloc, Jakarta" },
                    { l: "Time", v: "08:00 – 15:30 WIB" },
                    { l: "Capacity", v: "100–200 attendees" },
                    { l: "Format", v: "Keynotes + 95-min hands-on workshop" },
                  ].map((d, i) => (
                    <div key={i} style={{ display: "flex", gap: 8, fontSize: 13 }}>
                      <span style={{ color: T.muted, minWidth: 70, fontWeight: 600 }}>{d.l}</span>
                      <span style={{ color: T.text }}>{d.v}</span>
                    </div>
                  ))}
                </div>

                <div style={{
                  padding: "14px 16px", borderRadius: 10,
                  background: T.blueDim, border: `1px solid rgba(59,130,246,0.12)`,
                }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: T.blue, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>You'll walk away with</div>
                  <div style={{ fontSize: 13, color: T.text, lineHeight: 1.6 }}>
                    A GPU sizing proposal, cost estimate, and 7-day continued access to the IONext platform to keep building.
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Journey arrow */}
        <FadeIn delay={0.3}>
          <div style={{
            textAlign: "center", marginTop: 32,
            padding: "16px 24px", borderRadius: 12,
            background: T.bgCard, border: `1px solid ${T.border}`,
            display: "inline-flex", alignItems: "center", gap: 24,
            marginLeft: "50%", transform: "translateX(-50%)",
            flexWrap: "wrap", justifyContent: "center",
          }}>
            {["Explore", "Identify", "Build", "Size", "Commit"].map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{
                  fontSize: 13, fontWeight: i === 4 ? 700 : 500,
                  color: i === 4 ? T.nvidia : T.text,
                }}>{s}</span>
                {i < 4 && <span style={{ color: T.dim, fontSize: 16 }}>→</span>}
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function UseCases() {
  const cases = [
    { icon: "👁", id: "FR", name: "Face Recognition", expert: "Nodeflux.ai", color: T.nvidia,
      desc: "Enterprise-grade face recognition running on local GPU — from security to identity verification, with full compliance.",
    },
    { icon: "🎙", id: "STT", name: "Speech-to-Text", expert: "Meeting.ai", color: T.amber,
      desc: "Meeting intelligence powered by open LLMs, fine-tuned for Bahasa Indonesia with real-time latency.",
    },
    { icon: "📄", id: "IDP", name: "Intelligent Document Processing", expert: "Feedloop / Pitjarus", color: T.blue,
      desc: "OCR + LLM pipeline that matches cloud API accuracy at a fraction of the cost and latency.",
    },
    { icon: "🤖", id: "BOT", name: "Agentic AI Chatbot", expert: "Kata.ai / Cekat.ai", color: T.purple,
      desc: "LLM-powered agents with tool-calling, RAG, and orchestration — built and hosted on sovereign infrastructure.",
    },
    { icon: "📊", id: "PA", name: "Predictive Analytics", expert: "Pitjarus", color: T.accent,
      desc: "GPU-accelerated forecasting for demand, inventory, and revenue — from model training to production inference.",
    },
  ];

  return (
    <section id="usecases" style={{ padding: "120px 32px", background: T.bg }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{
              display: "inline-block", fontSize: 11, fontWeight: 700, letterSpacing: 2,
              color: T.amber, textTransform: "uppercase", marginBottom: 16,
              padding: "4px 12px", borderRadius: 4, background: T.amberDim,
            }}>5 Production Use Cases</span>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, color: T.white, lineHeight: 1.15, margin: "0 0 16px", letterSpacing: "-0.02em" }}>
              Real AI. Real companies. Real GPUs.
            </h2>
            <p style={{ fontSize: 16, color: T.text, maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>
              Each use case is presented by an Indonesian company that runs it in production today — and at the Core Event, you build it yourself.
            </p>
          </div>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
          {cases.map((c, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <div
                style={{
                  padding: "24px 20px", borderRadius: 16,
                  background: T.bgCard, border: `1px solid ${T.border}`,
                  transition: "all 0.3s ease", cursor: "default", height: "100%",
                  display: "flex", flexDirection: "column",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = c.color + "40";
                  e.currentTarget.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = T.border;
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                  <span style={{ fontSize: 24 }}>{c.icon}</span>
                  <span style={{
                    fontSize: 10, fontWeight: 800, fontFamily: "monospace",
                    color: c.color, padding: "3px 8px", borderRadius: 4,
                    background: c.color + "15",
                  }}>{c.id}</span>
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: T.white, margin: "0 0 4px" }}>{c.name}</h3>
                <div style={{ fontSize: 12, color: c.color, fontWeight: 600, marginBottom: 10 }}>by {c.expert}</div>
                <p style={{ fontSize: 13, color: T.text, lineHeight: 1.6, margin: 0, flex: 1 }}>{c.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Agenda() {
  const [openEvent, setOpenEvent] = useState("satellite");

  const satellite = [
    { time: "08:00", label: "Registration & Welcome Coffee", type: "logistics" },
    { time: "08:20", label: "Opening Remarks — IONext CEO", type: "plenary" },
    { time: "08:35", label: "Context Setting: Why Production AI, Why Now", type: "plenary" },
    { time: "09:00", label: "Parallel Sessions Begin — Corporate × Builder Tracks", type: "parallel", highlight: true },
    { time: "09:05", label: "Use Case: Face Recognition (Nodeflux)", type: "usecase" },
    { time: "09:35", label: "Use Case: Speech-to-Text (Meeting.ai)", type: "usecase" },
    { time: "10:05", label: "Lightning Talk: Open Model Economics — IONext CTO", type: "lightning" },
    { time: "10:15", label: "Use Case: Intelligent Document Processing (Feedloop/Pitjarus)", type: "usecase" },
    { time: "10:45", label: "Use Case: Agentic AI Chatbot (Kata.ai/Cekat.ai)", type: "usecase" },
    { time: "11:10", label: "Combined Session: Cross-Track Shareback", type: "plenary" },
    { time: "11:35", label: "Workload Identification Exercise", type: "conversion", highlight: true },
    { time: "12:00", label: "Core Event Preview & CTA", type: "plenary" },
    { time: "12:15", label: "Closing Remarks & Networking Lunch", type: "logistics" },
  ];

  const core = [
    { time: "08:00", label: "Registration & Welcome Coffee", type: "logistics" },
    { time: "08:20", label: "Opening Keynote — IONext CEO", type: "plenary" },
    { time: "08:45", label: "Satellite Alumni Spotlight — 3 Sharebacks", type: "plenary" },
    { time: "09:00", label: "State of Play Address — NVIDIA Representative", type: "plenary", highlight: true },
    { time: "09:25", label: "Customer Keynote: AI in Production (Enterprise Client)", type: "inspire" },
    { time: "10:05", label: "Panel: \"What We Learned in the Trenches\"", type: "inspire" },
    { time: "10:55", label: "Analyst POV + IONext Platform Introduction", type: "inspire" },
    { time: "11:25", label: "ISHOMA — Prayer + Lunch + Demo Stations", type: "logistics" },
    { time: "12:40", label: "Workshop Kickoff — IONext Platform Access", type: "activate", highlight: true },
    { time: "12:50", label: "EXPLORE: Build Your Use Case on Live GPUs", type: "activate" },
    { time: "13:25", label: "APPLY: Map to Your Organization", type: "activate" },
    { time: "13:50", label: "SIZE: GPU Sizing Calculator + Cost Estimate", type: "activate", highlight: true },
    { time: "14:30", label: "\"What's Holding You Back\" — Open Q&A", type: "commit" },
    { time: "14:50", label: "Closing Keynote: The Next 90 Days", type: "commit" },
    { time: "15:05", label: "Commitment Prompt — 3 Tiers", type: "commit", highlight: true },
    { time: "15:15", label: "Closing & On-Site Consultations", type: "logistics" },
  ];

  const typeColor = {
    logistics: T.muted,
    plenary: T.nvidia,
    parallel: T.amber,
    usecase: T.purple,
    lightning: T.amber,
    conversion: T.blue,
    inspire: T.amber,
    activate: T.blue,
    commit: T.red,
  };

  const items = openEvent === "satellite" ? satellite : core;

  return (
    <section id="agenda" style={{ padding: "120px 32px", background: T.bg }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{
              display: "inline-block", fontSize: 11, fontWeight: 700, letterSpacing: 2,
              color: T.blue, textTransform: "uppercase", marginBottom: 16,
              padding: "4px 12px", borderRadius: 4, background: T.blueDim,
            }}>Detailed Agenda</span>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, color: T.white, lineHeight: 1.15, margin: "0 0 16px", letterSpacing: "-0.02em" }}>
              What to expect, hour by hour
            </h2>
          </div>
        </FadeIn>

        {/* Toggle */}
        <FadeIn delay={0.1}>
          <div style={{
            display: "inline-flex", padding: 4, borderRadius: 12,
            background: T.bgCard, border: `1px solid ${T.border}`,
            marginBottom: 32, marginLeft: "50%", transform: "translateX(-50%)",
          }}>
            {[
              { key: "satellite", label: "Satellite · Week 2" },
              { key: "core", label: "Core · Week 3" },
            ].map(t => (
              <button
                key={t.key}
                onClick={() => setOpenEvent(t.key)}
                style={{
                  padding: "10px 24px", borderRadius: 8, border: "none", cursor: "pointer",
                  fontSize: 14, fontWeight: 600, transition: "all 0.2s",
                  background: openEvent === t.key ? T.nvidia : "transparent",
                  color: openEvent === t.key ? "#000" : T.muted,
                  fontFamily: "inherit",
                }}
              >{t.label}</button>
            ))}
          </div>
        </FadeIn>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <div style={{
            position: "absolute", left: 54, top: 8, bottom: 8, width: 2,
            background: `linear-gradient(to bottom, ${T.nvidia}40, ${T.blue}40, ${T.border})`,
          }} />

          {items.map((item, i) => (
            <div key={`${openEvent}-${i}`} style={{
              display: "flex", gap: 16, alignItems: "flex-start",
              padding: "10px 0", position: "relative",
              opacity: 1,
              animation: `fadeSlideIn 0.4s ease-out ${i * 0.03}s both`,
            }}>
              <div style={{
                minWidth: 44, textAlign: "right",
                fontSize: 13, fontWeight: 600, fontFamily: "monospace",
                color: item.highlight ? T.white : T.muted,
                paddingTop: 2,
              }}>{item.time}</div>
              <div style={{
                width: 10, height: 10, borderRadius: "50%", marginTop: 5,
                background: item.highlight ? (typeColor[item.type] || T.muted) : T.dim,
                boxShadow: item.highlight ? `0 0 12px ${(typeColor[item.type] || T.muted)}50` : "none",
                flexShrink: 0, position: "relative", zIndex: 1,
              }} />
              <div style={{
                fontSize: 14, color: item.highlight ? T.white : T.text,
                fontWeight: item.highlight ? 600 : 400,
                lineHeight: 1.5, flex: 1,
                paddingBottom: 6,
              }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhoIsThisFor() {
  const personas = [
    { title: "C-Suite & VP Engineering", desc: "Get the ROI framework, cost benchmarks, and sovereignty thesis to greenlight AI infrastructure investment.", icon: "👔" },
    { title: "AI / ML Engineers", desc: "Build on real GPUs, see production pipelines, compare open vs. closed model performance firsthand.", icon: "⚙️" },
    { title: "Product & Innovation Leads", desc: "Map your organization's AI use cases to proven architectures with clear timelines and cost estimates.", icon: "🎯" },
    { title: "IT Infrastructure Teams", desc: "Understand GPU sizing, deployment patterns, and the operational reality of on-premise AI at scale.", icon: "🖥" },
  ];

  return (
    <section style={{ padding: "100px 32px", background: T.bg }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{
              display: "inline-block", fontSize: 11, fontWeight: 700, letterSpacing: 2,
              color: T.purple, textTransform: "uppercase", marginBottom: 16,
              padding: "4px 12px", borderRadius: 4, background: T.purple + "12",
            }}>Who Should Attend</span>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 800, color: T.white, letterSpacing: "-0.02em" }}>
              Built for decision-makers and builders alike
            </h2>
          </div>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
          {personas.map((p, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <div style={{
                padding: "24px 20px", borderRadius: 14,
                background: T.bgCard, border: `1px solid ${T.border}`,
                height: "100%",
              }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>{p.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: T.white, margin: "0 0 8px" }}>{p.title}</h3>
                <p style={{ fontSize: 13, color: T.text, lineHeight: 1.6, margin: 0 }}>{p.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Partners() {
  const partners = [
    { name: "NVIDIA", role: "Technology & GPU Partner", desc: "Powering the compute layer with L40S and RTX PRO 6000 — the sovereign AI hardware stack for Indonesia." },
    { name: "IONext", role: "Platform & Host", desc: "Indonesia's GPU cloud platform. Provides live infrastructure access, JupyterLab environments, and production deployment pipelines." },
    { name: "ASRock Rack", role: "Hardware Infrastructure", desc: "Enterprise-grade server solutions optimized for GPU workloads and on-premise AI deployment." },
    { name: "Festino", role: "Distribution & Go-to-Market", desc: "Bridging enterprise demand with infrastructure supply — the procurement and partnership layer." },
  ];

  return (
    <section id="partners" style={{ padding: "100px 32px", background: T.bg }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{
              display: "inline-block", fontSize: 11, fontWeight: 700, letterSpacing: 2,
              color: T.muted, textTransform: "uppercase", marginBottom: 16,
            }}>Organized by</span>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 800, color: T.white, letterSpacing: "-0.02em" }}>
              NVIDIA × IONext × ASRock Rack × Festino
            </h2>
          </div>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          {partners.map((p, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <div style={{
                padding: "24px 20px", borderRadius: 14,
                background: T.bgCard, border: `1px solid ${T.border}`,
                height: "100%",
              }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: T.white, marginBottom: 4 }}>{p.name}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: T.nvidia, marginBottom: 12 }}>{p.role}</div>
                <p style={{ fontSize: 13, color: T.text, lineHeight: 1.6, margin: 0 }}>{p.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Register() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="register" style={{
      padding: "120px 32px", position: "relative",
      background: `linear-gradient(180deg, ${T.bg} 0%, #0A1A10 50%, ${T.bg} 100%)`,
    }}>
      {/* Glow */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: 600, height: 600, borderRadius: "50%",
        background: `radial-gradient(circle, ${T.nvidiaGlow} 0%, transparent 70%)`,
        filter: "blur(80px)", pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 640, margin: "0 auto", position: "relative", textAlign: "center" }}>
        <FadeIn>
          <span style={{
            display: "inline-block", fontSize: 11, fontWeight: 700, letterSpacing: 2,
            color: T.nvidia, textTransform: "uppercase", marginBottom: 16,
            padding: "4px 12px", borderRadius: 4, background: T.nvidiaDim,
          }}>Free Registration</span>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, color: T.white, lineHeight: 1.15, margin: "0 0 16px", letterSpacing: "-0.02em" }}>
            Secure your spot
          </h2>
          <p style={{ fontSize: 16, color: T.text, lineHeight: 1.7, marginBottom: 40 }}>
            Register below and we'll send you full event details, your pre-registration survey,
            and a calendar invite for both events. Seats are limited.
          </p>
        </FadeIn>

        {!submitted ? (
          <FadeIn delay={0.1}>
            <div style={{
              padding: "32px 28px", borderRadius: 20,
              background: T.bgCard, border: `1px solid ${T.border}`,
              textAlign: "left",
            }}>
              {[
                { label: "Full Name", placeholder: "Enter your full name", type: "text" },
                { label: "Work Email", placeholder: "you@company.com", type: "email" },
                { label: "Company", placeholder: "Your organization", type: "text" },
                { label: "Job Title", placeholder: "e.g. CTO, VP Engineering, Data Scientist", type: "text" },
              ].map((f, i) => (
                <div key={i} style={{ marginBottom: 18 }}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: T.text, marginBottom: 6 }}>{f.label}</label>
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    style={{
                      width: "100%", padding: "12px 14px", borderRadius: 10,
                      background: T.surface, border: `1px solid ${T.border}`,
                      color: T.white, fontSize: 14, outline: "none",
                      transition: "border-color 0.2s", boxSizing: "border-box",
                      fontFamily: "inherit",
                    }}
                    onFocus={e => e.target.style.borderColor = T.nvidia}
                    onBlur={e => e.target.style.borderColor = T.border}
                  />
                </div>
              ))}

              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                  Which event(s) are you interested in?
                </label>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  {["Satellite Event (Week 2)", "Core Event (Week 3)", "Both Events"].map((o, i) => (
                    <label key={i} style={{
                      display: "flex", alignItems: "center", gap: 8,
                      padding: "10px 14px", borderRadius: 10,
                      background: T.surface, border: `1px solid ${T.border}`,
                      cursor: "pointer", fontSize: 13, color: T.text,
                      transition: "all 0.2s",
                    }}>
                      <input type="radio" name="event" defaultChecked={i === 2} style={{ accentColor: T.nvidia }} />
                      {o}
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setSubmitted(true)}
                style={{
                  width: "100%", padding: "14px 24px", borderRadius: 12,
                  background: T.nvidia, color: "#000", fontSize: 16, fontWeight: 700,
                  border: "none", cursor: "pointer", transition: "all 0.2s",
                  fontFamily: "inherit",
                  boxShadow: `0 4px 30px ${T.nvidiaGlow}`,
                }}
                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-1px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
              >
                Register Now →
              </button>

              <p style={{ fontSize: 12, color: T.muted, textAlign: "center", marginTop: 12 }}>
                After registration, you'll receive a 5-question survey to help us personalize your experience.
              </p>
            </div>
          </FadeIn>
        ) : (
          <FadeIn>
            <div style={{
              padding: "48px 28px", borderRadius: 20,
              background: T.bgCard, border: `1px solid rgba(118,185,0,0.2)`,
              textAlign: "center",
            }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>✓</div>
              <h3 style={{ fontSize: 24, fontWeight: 700, color: T.white, marginBottom: 8 }}>You're registered!</h3>
              <p style={{ fontSize: 15, color: T.text, lineHeight: 1.6, maxWidth: 400, margin: "0 auto" }}>
                Check your inbox for event details and the pre-registration survey. We'll use your responses to personalize your experience — including your badge, track recommendation, and workshop setup.
              </p>
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{
      padding: "40px 32px", borderTop: `1px solid ${T.border}`,
      background: T.bg,
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: T.white, marginBottom: 4 }}>AI Production at Scale: Indonesia 2026</div>
          <div style={{ fontSize: 12, color: T.muted }}>NVIDIA × IONext × ASRock Rack × Festino</div>
        </div>
        <div style={{ fontSize: 12, color: T.dim }}>
          April 2026 · Jakarta, Indonesia
        </div>
      </div>
    </footer>
  );
}

/* ─── MAIN APP ─── */
export default function App() {
  return (
    <div style={{
      minHeight: "100vh", background: T.bg, color: T.text,
      fontFamily: "'Outfit', 'DM Sans', system-ui, -apple-system, sans-serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::selection { background: rgba(118,185,0,0.3); color: #fff; }
        body { overflow-x: hidden; }
        input::placeholder { color: ${T.dim}; }
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <Nav />
      <Hero />
      <WhyAttend />
      <TwoEvents />
      <UseCases />
      <WhoIsThisFor />
      <Agenda />
      <Partners />
      <Register />
      <Footer />
    </div>
  );
}
