import { useState } from "react";

const C = {
  dark: "#0F1923",
  card: "#1A2736",
  cardHover: "#1E2F40",
  green: "#2DB54E",
  greenGlow: "rgba(45,181,78,0.13)",
  yellow: "#F5A623",
  yellowGlow: "rgba(245,166,35,0.10)",
  blue: "#42A5F5",
  blueGlow: "rgba(66,165,245,0.10)",
  red: "#EF5350",
  purple: "#AB6DD8",
  white: "#FFFFFF",
  text: "#E2E8F0",
  muted: "#8B9DB5",
  dim: "#475569",
  line: "rgba(255,255,255,0.06)",
};

const useCases = [
  { id: "fr", short: "Face Recognition", expert: "Nodeflux.ai", icon: "\u{1F441}\uFE0F", color: "#4FC3F7" },
  { id: "stt", short: "Speech-to-Text", expert: "Meeting.ai", icon: "\u{1F399}\uFE0F", color: "#AB6DD8" },
  { id: "idp", short: "Intelligent Doc Processing", expert: "Feedloop / Pitjarus", icon: "\u{1F4C4}", color: "#F5A623" },
  { id: "chat", short: "Chatbot & Agentic AI", expert: "Kata.ai / Cekat.ai", icon: "\u{1F916}", color: "#2DB54E" },
  { id: "pred", short: "Predictive Analytics", expert: "Pitjarus", icon: "\u{1F4C8}", color: "#EF5350" },
];

const funnelStages = [
  { label: "Awareness", color: "#78A55A", emoji: "\u{1F4E2}", width: "100%", event: "Pre-Event", desc: "Registration + pre-survey qualification" },
  { label: "Interest", color: "#D4A843", emoji: "\u{1F50D}", width: "88%", event: "Satellite", desc: "5 use case showcases deepen curiosity" },
  { label: "Consideration", color: "#C47B3B", emoji: "\u{1F914}", width: "76%", event: "Satellite", desc: "Open model economics + ROI data shift thinking" },
  { label: "Intent", color: "#4AADA8", emoji: "\u{1F3AF}", width: "62%", event: "Satellite \u2192 Core", desc: "Workload ID Exercise \u2014 every attendee declares a use case" },
  { label: "Evaluation", color: "#D4736A", emoji: "\u2699\uFE0F", width: "48%", event: "Core", desc: "Hands-on build on IONext platform with live GPUs" },
  { label: "Purchase", color: "#9B7CC4", emoji: "\u{1F4B0}", width: "34%", event: "Core", desc: "Tiered commitment + pilot pricing + PO path" },
];

const satelliteData = {
  title: "Satellite Event \u2014 Use Case & Proof Points",
  subtitle: "Week 2 April 2026 \u00B7 08:00\u201313:00 WIB \u00B7 Apple Developer Academy, Jakarta",
  goal: "Interest \u2192 Consideration \u2192 Intent",
  capacity: "50\u2013100 pax \u00B7 2 parallel tracks",
  sections: [
    {
      phase: "OPENING PLENARY",
      phaseColor: C.green,
      phaseSub: "All attendees together",
      items: [
        { time: "08:00", dur: "20m", session: "Registration & Welcome Coffee", detail: "Networking \u00B7 Hand out Workload ID Cards to every attendee for later exercise.", type: "logistics", gap: null },
        { time: "08:20", dur: "15m", session: "Opening Remarks", detail: "Frame purpose: \u201CToday you\u2019ll see 5 real production AI use cases from practitioners who\u2019ve done it. Next week, you\u2019ll build your own on live GPUs.\u201D Set expectation: every attendee leaves with a concrete use case to bring to Core Event.", type: "plenary", gap: "Gap #1 Fix \u2014 Pre-event survey data used to brief speakers on audience composition & assign parallel track seating" },
        { time: "08:35", dur: "20m", session: "Context Setting: Why Production AI, Why Now", detail: "IONext presents: IDC 33.6% CAGR for APAC AI spending, data sovereignty constraints, cloud cost asymmetry. End with the wedge: \u201CThe performance gap between open and closed models has closed. The only question left is where you run it.\u201D", type: "plenary", gap: null },
      ],
    },
    {
      phase: "PARALLEL SESSIONS",
      phaseColor: C.yellow,
      phaseSub: "09:00\u201311:15 \u00B7 2 tracks: Corporate (ROI & risk) vs Builder (architecture & failures)",
      items: [
        { time: "09:00", dur: "5m", session: "Track Opening & Moderator Intro", detail: "Corporate track: business outcomes, ROI, risk framing \u00B7 Builder track: technical architecture, GPU setup, what failed and why", type: "parallel", gap: null },
        { time: "09:05", dur: "25m", session: "Use Case #1: Face Recognition", detail: "Corporate \u2192 ROI & risk from enterprise face rec deployment, compliance considerations, operational impact \u00B7 Builder \u2192 GPU architecture (L40S), model pipeline, CUDA optimization, deployment lessons", type: "usecase", speaker: "Nodeflux.ai", ucColor: "#4FC3F7" },
        { time: "09:30", dur: "25m", session: "Use Case #2: LLM Speech-to-Text", detail: "Corporate \u2192 Business efficiency gains from automated meeting intelligence, adoption metrics \u00B7 Builder \u2192 STT pipeline architecture, open model fine-tuning, latency optimization, what failed", type: "usecase", speaker: "Meeting.ai", ucColor: "#AB6DD8" },
        { time: "09:55", dur: "10m", session: "\u26A1 Lightning Talk: Open Model Economics", detail: "IONext presents live benchmark data: OCR accuracy parity across GPT-5.2, open models (Qwen 3 VL 30B), and Gemini 3 Flash. Open model response time 2.7s vs closed 6.8\u201312s. 70% cost savings at scale. \u201CSame outcome. Faster. Cheaper. More scalable.\u201D This is the Consideration \u2192 Intent pivot.", type: "conversion", gap: "Gap #2 Fix \u2014 Economics lightning talk inserted mid-session to land the cost argument while attention is fresh" },
        { time: "10:05", dur: "25m", session: "Use Case #3: Intelligent Document Processing", detail: "Corporate \u2192 ROI from document automation at enterprise scale, error reduction metrics \u00B7 Builder \u2192 IDP tech stack, GPU inference pipeline on L40S, OCR+LLM integration, lessons learned", type: "usecase", speaker: "Feedloop / Pitjarus", ucColor: "#F5A623" },
        { time: "10:30", dur: "25m", session: "Use Case #4: Chatbot & Agentic AI", detail: "Corporate \u2192 Operational impact from agentic AI, customer service transformation, cost displacement \u00B7 Builder \u2192 Agent orchestration architecture, LLM integration, RAG pipeline, trade-offs between open vs closed models", type: "usecase", speaker: "Kata.ai / Cekat.ai", ucColor: "#2DB54E" },
        { time: "10:55", dur: "20m", session: "Use Case #5: Predictive Analytics / Forecast", detail: "Corporate \u2192 Model ROI, adoption journey from pilot to production, decision-maker buy-in strategy \u00B7 Builder \u2192 Model development on GPU, infra setup, retraining pipeline, failure recovery patterns", type: "usecase", speaker: "Pitjarus", ucColor: "#EF5350" },
      ],
    },
    {
      phase: "COMBINED DEBRIEF & QUALIFICATION",
      phaseColor: C.blue,
      phaseSub: "All attendees reconvene \u2014 this is where Intent forms",
      items: [
        { time: "11:15", dur: "5m", session: "Regroup & Transition", detail: "Attendees return to plenary hall", type: "logistics" },
        { time: "11:20", dur: "15m", session: "Cross-Session Shareback", detail: "1\u20132 representatives from each track share their top insight. Creates peer connection across Corporate & Builder perspectives. Surfaces common themes.", type: "plenary" },
        { time: "11:35", dur: "25m", session: "\u2605 Workload Identification Exercise", detail: "Every attendee completes their Workload ID Card:\n\u2460 Which of the 5 use cases resonated most?\n\u2461 What is your current approach (API / manual / none)?\n\u2462 What would change if you ran this on local GPU?\n\u2463 What\u2019s your realistic timeline? (3/6/12 months)\n\nCard becomes their ticket to Core Event + your lead qualification artifact.", type: "conversion", gap: "Gap #3 Fix \u2014 Structured conversion gate replaces informal Q&A. Every attendee produces a tangible artifact that feeds into Core Event grouping." },
        { time: "12:00", dur: "15m", session: "Core Event Preview & CTA", detail: "Teaser of Core Event: \u201CBring your Workload ID Card \u2014 next week, you\u2019ll build your chosen use case on IONext\u2019s live GPU platform with the same experts you heard today.\u201D Confirm Core attendance on the spot via QR.", type: "plenary", gap: "Gap #3 Fix \u2014 Satellite\u2192Core bridge: card creates accountability, preview creates anticipation, same experts create continuity" },
        { time: "12:15", dur: "45m", session: "Closing Remarks & Lunch", detail: "Official close, lunch, and open networking. IONext team + use case experts (Nodeflux, Meeting.ai, Kata.ai, Pitjarus, Feedloop) available for 1-on-1 conversations.", type: "logistics" },
      ],
    },
  ],
};

const coreData = {
  title: "Core Event \u2014 Deployment & Activation",
  subtitle: "Week 3 April 2026 \u00B7 08:00\u201315:30 WIB \u00B7 Posbloc, Jakarta",
  goal: "Intent \u2192 Evaluation \u2192 Purchase",
  capacity: "100\u2013200 pax \u00B7 Single track + hands-on workshop on IONext platform",
  sections: [
    {
      phase: "PHASE 1: CONVERGE",
      phaseColor: C.green,
      phaseSub: "Reconnect & Elevate Context \u00B7 Make vision tangible, reduce fear",
      items: [
        { time: "08:00", dur: "20m", session: "Registration & Welcome Coffee", detail: "Collect Workload ID Cards from Satellite alumni \u2192 used to assign workshop use-case groups. New attendees receive brief orientation + blank card to fill.", type: "logistics", gap: "Gap #1 Fix \u2014 Pre-survey tags + Workload ID Cards used to pre-assign workshop groups by use case interest" },
        { time: "08:20", dur: "25m", session: "Opening Keynote", detail: "Big picture narrative: \u201CWhere we are, where we\u2019re going.\u201D Reference the 5 use cases from Satellite to create continuity. Frame the day: \u201CToday you stop watching and start building.\u201D", type: "converge" },
        { time: "08:45", dur: "15m", session: "Satellite Alumni Spotlight", detail: "3\u20134 Satellite attendees do brief 2\u20133 min sharebacks. Each shares which use case they chose on their Workload ID Card and why it matters for their org. Creates belonging + social proof + continuity.", type: "converge" },
        { time: "09:00", dur: "25m", session: "State of Play Address (NVIDIA)", detail: "Executive/thought leader frames urgency & opportunity: sovereign AI thesis, production GPU economics, why L40S & RTX PRO 6000 Blackwell are the right compute for Indonesia\u2019s AI moment. Ecosystem endorsement, not product pitch.", type: "converge" },
      ],
    },
    {
      phase: "PHASE 2: INSPIRE",
      phaseColor: C.yellow,
      phaseSub: "Build Conviction Through Real Stories \u00B7 Same experts from Satellite return",
      items: [
        { time: "09:25", dur: "40m", session: "Customer/Practitioner Keynote", detail: "Real enterprise, real AI implementation, real production results. Priority speaker: a name from IONext\u2019s client list (PLN, Astra, Bank BRI). Focus on the full journey: pilot \u2192 production \u2192 scale, and what unlocked each transition.", type: "inspire" },
        { time: "10:05", dur: "50m", session: "Panel: \u201CWhat We Learned in the Trenches\u201D", detail: "Satellite use case experts return as panelists. Moderated discussion surfacing: what actually failed, GPU sizing surprises, cost vs. expectation, sovereignty wins, open model transitions. Attendees hear the same practitioners they learned from last week \u2014 now in candid conversation.", type: "inspire",
          speakers: ["Nodeflux.ai", "Meeting.ai", "Kata.ai / Cekat.ai", "Pitjarus", "Feedloop"] },
        { time: "10:55", dur: "30m", session: "Analyst/Expert POV + Open Model Deep-Dive", detail: "External validation: ROI benchmarks, TCO frameworks, adoption trends. IONext co-presents updated open model economics. Ground the aspirational stories in hard numbers. End with: \u201CNow you\u2019ve heard the stories and seen the data. After lunch, you build.\u201D", type: "inspire" },
      ],
    },
    {
      phase: "ISHOMA BREAK",
      phaseColor: C.dim,
      phaseSub: "Prayer + Lunch + Workshop Prep",
      items: [
        { time: "11:25", dur: "75m", session: "ISHOMA (Sholat Dzuhur + Lunch)", detail: "During lunch: IONext ops team finalizes workshop GPU environment provisioning. Use case expert 1-on-1 consultation corners open (Nodeflux, Meeting.ai, Kata.ai/Cekat.ai, Pitjarus, Feedloop). Warm leads start early conversations. Workshop group assignments posted.", type: "logistics", gap: "Gap #4 Fix \u2014 Break shortened from 90\u219275 min to give more time to the expanded workshop" },
      ],
    },
    {
      phase: "PHASE 3: ACTIVATE \u2014 HANDS-ON ON IONEXT PLATFORM",
      phaseColor: C.blue,
      phaseSub: "100 min total (expanded from 60) \u00B7 Every attendee builds on live GPUs",
      items: [
        { time: "12:40", dur: "10m", session: "\u{1F680} IONext Platform Onboarding", detail: "Every attendee receives IONext platform access credentials. Brief walkthrough: accessing GPU instances (L40S / RTX PRO 6000), JupyterLab environment, pre-loaded notebooks for all 5 use cases. IONext AI dev experts assigned to each table cluster (1 expert per 8\u201310 attendees).", type: "activate", ionext: true },
        { time: "12:50", dur: "30m", session: "\u2605 EXPLORE: Build Your Use Case on Live GPUs", detail: "Attendees grouped by Workload ID Card use case choice. Each group gets a pre-configured notebook on IONext matching their chosen use case:\n\n\u{1F441}\uFE0F Face Recognition \u2192 Nodeflux expert mentors\n\u{1F399}\uFE0F Speech-to-Text \u2192 Meeting.ai expert mentors\n\u{1F4C4} IDP \u2192 Feedloop/Pitjarus expert mentors\n\u{1F916} Agentic Chatbot \u2192 Kata.ai/Cekat.ai expert mentors\n\u{1F4C8} Predictive Analytics \u2192 Pitjarus expert mentors\n\nRun real inference on IONext\u2019s GPUs. See actual latency, accuracy, and throughput. \u201CI can see this working \u2014 on a real platform I can use tomorrow.\u201D", type: "activate", ionext: true,
          speakers: ["Nodeflux.ai", "Meeting.ai", "Feedloop / Pitjarus", "Kata.ai / Cekat.ai", "Pitjarus"],
          gap: "Gap #4 Fix \u2014 Explore expanded 20\u219230 min. IONext platform is the venue, not just a demo. Same experts from Satellite become hands-on mentors." },
        { time: "13:20", dur: "25m", session: "\u2605 APPLY: Map It to Your Organization", detail: "Guided worksheet (digital, on IONext platform): What data do you have? What workflow does this replace? Who benefits? Which open model fits? IONext AI dev experts help attendees configure model parameters for their specific org context. Pair with a neighbor for peer validation.", type: "activate", ionext: true },
        { time: "13:45", dur: "35m", session: "\u2605 SIZE: GPU Sizing Calculator & Cost Estimator", detail: "IONext\u2019s live sizing tool on the platform: attendees input their use case parameters (data volume, concurrency needs, model size, SLA requirements). Tool outputs:\n\n\u2022 Recommended GPU type (L40S vs RTX PRO 6000 Blackwell)\n\u2022 Estimated GPU count (typically 8\u201332 per use case)\n\u2022 Monthly cost on IONext platform\n\u2022 Projected ROI vs. current approach (API costs / manual process)\n\nIONext solutions engineers do 1-on-1 table reviews. This is the number attendees take to their CFO.", type: "activate", ionext: true,
          gap: "Gap #4 Fix \u2014 SIZE expanded 20\u219235 min with live calculator. This is where purchase intent crystallizes. The output is a concrete proposal, not a feeling." },
      ],
    },
    {
      phase: "PHASE 4: COMMIT",
      phaseColor: C.red,
      phaseSub: "From Confidence to Decision \u00B7 Structured action replaces verbal declaration",
      items: [
        { time: "14:20", dur: "20m", session: "\u201CWhat\u2019s Holding You Back\u201D \u2014 Open Q&A", detail: "Objection handling in safe peer environment. On stage: IONext team + NVIDIA representative + Festino + 2\u20133 use case experts. Address: cost concerns, migration complexity, sovereignty questions, team readiness, vendor lock-in fears. Use case experts share how they overcame the same objections.", type: "commit" },
        { time: "14:40", dur: "15m", session: "Closing Keynote: The Next 90 Days", detail: "Frame the journey ahead with clear milestones. Present the 3-tier commitment menu. Announce event-exclusive incentives:\n\u2022 15% off first 3 months on IONext platform (valid 30 days)\n\u2022 IONext platform accounts from workshop remain active for 14-day free trial\n\u2022 Priority onboarding for Tier 2 & 3 commitments\n\nCreate urgency: \u201CYour GPU sizing is done. Your use case is validated. The only step left is yours.\u201D", type: "commit", ionext: true,
          gap: "Gap #5 Fix \u2014 Tiered commitment replaces vague verbal declaration. Event-exclusive pricing creates urgency. 14-day trial reduces friction to continue." },
        { time: "14:55", dur: "15m", session: "\u2605 Commitment Prompt (3-Tier Action)", detail: "Tier 1 \u201CExplore\u201D: Book 30-min IONext consultation via QR code.\nTier 2 \u201CPilot\u201D: Submit Pilot Request Form (use case, GPU count from sizing exercise, timeline). IONext delivers custom sizing proposal within 5 business days.\nTier 3 \u201CProcure\u201D: Meet IONext + Festino on-site for quotation & PO path. Event-exclusive pricing applied.\n\nLive counter on screen shows real-time commitments per tier. Social proof accelerates decisions.", type: "commit", ionext: true,
          gap: "Gap #5 Fix \u2014 Physical/digital commitment artifact with live social proof counter. Three clear paths, not one vague ask." },
        { time: "15:10", dur: "20m", session: "Close & On-Site Consultations", detail: "MC closes officially. IONext solutions team + Festino procurement team + use case experts remain on-site for Tier 2 and Tier 3 conversations. This is where deals begin.\n\nAttendees keep IONext platform access (14-day trial). Post-event cadence begins immediately.", type: "logistics", ionext: true,
          gap: "Gap #6 Fix \u2014 90-day post-event cadence starts: D1\u20133 recap email, D3\u20135 sizing proposals, W2 deep-dive calls, W3\u20134 pilot provisioning" },
      ],
    },
  ],
};

const tabs = [
  { label: "Strategy", icon: "\u25C9" },
  { label: "Satellite Event", icon: "\u{1F4E1}" },
  { label: "Core Event", icon: "\u{1F3AF}" },
  { label: "KPIs & Follow-Up", icon: "\u{1F4CA}" },
];

export default function Board() {
  const [tab, setTab] = useState(0);

  return (
    <div style={{
      minHeight: "100vh",
      background: `linear-gradient(175deg, ${C.dark} 0%, #080E14 100%)`,
      color: C.text,
      fontFamily: "'DM Sans', system-ui, -apple-system, sans-serif",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet" />

      <div style={{ padding: "24px 28px 0", borderBottom: `1px solid ${C.line}` }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: 2.5, color: C.green, textTransform: "uppercase", fontWeight: 600 }}>
          NVIDIA \u00D7 IONext \u00D7 ASRock Rack \u00D7 Festino
        </span>
        <h1 style={{ fontSize: 24, fontWeight: 700, margin: "6px 0 2px", letterSpacing: -0.3 }}>
          AI Production at Scale: <span style={{ color: C.green }}>Indonesia 2026</span>
        </h1>
        <p style={{ color: C.muted, fontSize: 13, margin: "0 0 16px" }}>
          Event Conversion Strategy \u00B7 Committee Briefing \u00B7 Jakarta, April 2026
        </p>
        <div style={{ display: "flex", gap: 0, overflowX: "auto" }}>
          {tabs.map((t, i) => (
            <button key={i} onClick={() => setTab(i)} style={{
              padding: "9px 18px", background: tab === i ? C.card : "transparent",
              border: "none", borderTop: tab === i ? `2px solid ${C.green}` : "2px solid transparent",
              borderRadius: "6px 6px 0 0", color: tab === i ? C.white : C.dim,
              fontFamily: "inherit", fontSize: 12.5, fontWeight: tab === i ? 600 : 400,
              cursor: "pointer", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 6,
            }}>
              <span style={{ fontSize: 13 }}>{t.icon}</span> {t.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "20px 28px 48px" }}>
        {tab === 0 && <StrategyTab />}
        {tab === 1 && <RundownTab data={satelliteData} />}
        {tab === 2 && <RundownTab data={coreData} />}
        {tab === 3 && <KPITab />}
      </div>
    </div>
  );
}

function StrategyTab() {
  return (
    <div>
      <Sec icon="\u25C9" title="Conversion Funnel" sub="Satellite is the marketing engine \u2192 Core is the sales engine" />
      <div style={{ background: C.card, borderRadius: 10, padding: "20px 20px 16px", marginBottom: 28 }}>
        {funnelStages.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 5 }}>
            <div style={{ width: s.width, minWidth: 160, background: `linear-gradient(90deg, ${s.color}CC, ${s.color}55)`, borderRadius: 5, padding: "7px 12px", display: "flex", alignItems: "center", gap: 7 }}>
              <span style={{ fontSize: 13 }}>{s.emoji}</span>
              <span style={{ fontWeight: 600, fontSize: 12, color: C.white }}>{s.label}</span>
            </div>
            <span style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: s.color, background: `${s.color}18`, padding: "2px 7px", borderRadius: 3, whiteSpace: "nowrap", fontWeight: 600 }}>{s.event}</span>
            <span style={{ fontSize: 11, color: C.muted, flex: 1, minWidth: 0 }}>{s.desc}</span>
          </div>
        ))}
        <div style={{ display: "flex", gap: 10, fontSize: 11, color: C.muted, borderTop: `1px solid ${C.line}`, paddingTop: 12, marginTop: 10, flexWrap: "wrap" }}>
          <span>\u25C0 <strong style={{ color: C.green }}>Satellite = Marketing Engine</strong></span>
          <span style={{ color: C.line }}>|</span>
          <span><strong style={{ color: C.blue }}>Core = Sales Engine</strong> \u25B6</span>
        </div>
      </div>

      <Sec icon="\u{1F9E0}" title="5 Use Cases & Expert Partners" sub="Woven through both events \u2014 Satellite teaches, Core activates on IONext" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: 10, marginBottom: 28 }}>
        {useCases.map(uc => (
          <div key={uc.id} style={{ background: C.card, borderRadius: 8, padding: 14, borderTop: `2px solid ${uc.color}` }}>
            <div style={{ fontSize: 22, marginBottom: 6 }}>{uc.icon}</div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: C.white, marginBottom: 4 }}>{uc.short}</div>
            <div style={{ fontSize: 11, color: uc.color, fontFamily: "'JetBrains Mono', monospace", fontWeight: 600 }}>{uc.expert}</div>
            <div style={{ fontSize: 10, color: C.muted, marginTop: 6, lineHeight: 1.5 }}>Satellite: present \u2192 Core: panel + mentor</div>
          </div>
        ))}
      </div>

      <Sec icon="\u{1F504}" title="Expert Journey Across Events" sub="Each partner appears twice \u2014 presenter at Satellite, mentor + panelist at Core" />
      <div style={{ background: C.card, borderRadius: 10, padding: 18, marginBottom: 28 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 12, alignItems: "start" }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.green, marginBottom: 8, fontFamily: "'JetBrains Mono', monospace" }}>SATELLITE (WEEK 2)</div>
            <div style={{ fontSize: 12, color: C.text, lineHeight: 1.7 }}>
              Each expert delivers a <strong style={{ color: C.white }}>25-min use case talk</strong> in parallel sessions (Corporate: business ROI \u00B7 Builder: technical deep-dive). 5 real production stories across both tracks.
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, padding: "0 8px" }}>
            <span style={{ fontSize: 20 }}>\u2192</span>
            <span style={{ fontSize: 9, color: C.muted, writingMode: "vertical-rl", letterSpacing: 1 }}>BRIDGE</span>
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.blue, marginBottom: 8, fontFamily: "'JetBrains Mono', monospace" }}>CORE (WEEK 3)</div>
            <div style={{ fontSize: 12, color: C.text, lineHeight: 1.7 }}>
              Experts return as <strong style={{ color: C.white }}>panel speakers</strong> (Phase 2: \u201CIn the Trenches\u201D) and <strong style={{ color: C.white }}>hands-on mentors</strong> during the IONext platform workshop (Phase 3). They help attendees build the same use case on live GPUs.
            </div>
          </div>
        </div>
      </div>

      <Sec icon="\u{1F680}" title="IONext Platform: Evaluation-to-Purchase Engine" sub="Platform access is the bridge from 'I see it working' to 'I'm building on it'" />
      <div style={{ background: `linear-gradient(135deg, ${C.greenGlow}, ${C.blueGlow})`, border: `1px solid ${C.green}33`, borderRadius: 10, padding: 20, marginBottom: 28 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 14 }}>
          {[
            { step: "1", title: "Onboard at Workshop", desc: "Every Core attendee gets IONext credentials. GPU instances (L40S / RTX PRO 6000) pre-provisioned with JupyterLab + notebooks for all 5 use cases.", color: C.green },
            { step: "2", title: "Build with Expert Help", desc: "IONext AI dev experts at each table (1:8\u201310 ratio). Use case experts from Satellite rotate as mentors. Real inference on real GPUs \u2014 on a platform they can keep using.", color: C.blue },
            { step: "3", title: "Size & Price on Platform", desc: "Live sizing tool: input org parameters \u2192 get GPU type, count, monthly cost, and ROI projection. The output is a concrete proposal for their CFO.", color: C.yellow },
            { step: "4", title: "Keep Access (14-Day Trial)", desc: "Accounts stay active post-event. 15% off first 3 months for commitments within 30 days. Reduces friction from \u201CI liked the demo\u201D to \u201CI\u2019m already building.\u201D", color: C.red },
          ].map(s => (
            <div key={s.step} style={{ background: "rgba(0,0,0,0.25)", borderRadius: 8, padding: 14 }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: s.color, fontWeight: 700, marginBottom: 4 }}>Step {s.step}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.white, marginBottom: 6 }}>{s.title}</div>
              <div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.6 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <Sec icon="\u26A1" title="6 Gaps \u2192 All Integrated Into Rundowns" sub="Every fix is embedded directly \u2014 see Satellite & Core tabs for exact placement" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 10 }}>
        {[
          { n: 1, title: "No Pre-Event Qualification", fix: "5-question survey \u2192 segment leads, brief speakers, assign workshop groups", where: "Pre-Event + both rundowns", color: C.green },
          { n: 2, title: "No Economics Pivot", fix: "Lightning talk mid-session with OCR benchmark data \u2014 consideration \u2192 intent pivot", where: "Satellite \u00B7 10:00", color: C.yellow },
          { n: 3, title: "No Conversion Gate", fix: "Workload ID Exercise (25 min) \u2014 every attendee fills a card = Core Event ticket + lead artifact", where: "Satellite \u00B7 11:35", color: C.blue },
          { n: 4, title: "Workshop Too Short", fix: "Expanded to 100 min incl. IONext onboarding. Platform access + expert mentors + sizing calculator", where: "Core \u00B7 Phase 3", color: C.blue },
          { n: 5, title: "Verbal Commitment", fix: "3-tier action menu + live counter + 15% pilot pricing + 14-day IONext trial", where: "Core \u00B7 Phase 4", color: C.yellow },
          { n: 6, title: "No Post-Event Cadence", fix: "90-day sequence: D1\u20133 recap \u2192 D3\u20135 proposals \u2192 W2 deep-dive \u2192 W4 pilot \u2192 D90 contract", where: "Post-Event", color: C.green },
        ].map(g => (
          <div key={g.n} style={{ background: C.card, borderRadius: 8, padding: 14, borderLeft: `3px solid ${g.color}` }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.white, marginBottom: 4 }}>Gap #{g.n}: {g.title}</div>
            <div style={{ fontSize: 11.5, color: C.text, lineHeight: 1.5, marginBottom: 6 }}>{g.fix}</div>
            <div style={{ fontSize: 10, color: g.color, fontFamily: "'JetBrains Mono', monospace" }}>\u2192 {g.where}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RundownTab({ data }) {
  const [expanded, setExpanded] = useState(null);

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 3px" }}>{data.title}</h2>
        <p style={{ color: C.muted, fontSize: 12, margin: "0 0 6px" }}>{data.subtitle}</p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Tag color={C.green} text={`Goal: ${data.goal}`} />
          <Tag color={C.muted} text={data.capacity} />
        </div>
      </div>

      {data.sections.map((sec, si) => (
        <div key={si} style={{ marginBottom: 20 }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "10px 14px", background: `${sec.phaseColor}15`,
            borderLeft: `3px solid ${sec.phaseColor}`, borderRadius: "6px", marginBottom: 6,
          }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: sec.phaseColor, fontFamily: "'JetBrains Mono', monospace" }}>{sec.phase}</span>
            <span style={{ fontSize: 11, color: C.muted }}>\u2014</span>
            <span style={{ fontSize: 11.5, color: C.text }}>{sec.phaseSub}</span>
          </div>

          {sec.items.map((item, ii) => {
            const key = `${si}-${ii}`;
            const isOpen = expanded === key;
            const tc = getTypeStyle(item.type);
            const isKey = item.session.startsWith("\u2605");
            const hasGap = !!item.gap;
            const hasIonext = !!item.ionext;

            return (
              <div key={ii} onClick={() => setExpanded(isOpen ? null : key)} style={{
                display: "grid", gridTemplateColumns: "62px 46px 1fr",
                gap: 10, padding: "9px 12px",
                background: isKey ? `${tc.border}10` : isOpen ? "rgba(255,255,255,0.03)" : "transparent",
                borderRadius: 6,
                borderLeft: isKey ? `3px solid ${tc.border}` : item.ucColor ? `3px solid ${item.ucColor}` : "3px solid transparent",
                cursor: "pointer", marginBottom: 1,
              }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.muted, paddingTop: 2 }}>{item.time}</span>
                <span style={{ fontSize: 10, color: tc.text, background: tc.bg, padding: "2px 6px", borderRadius: 3, textAlign: "center", fontWeight: 600, alignSelf: "start", marginTop: 2 }}>{item.dur}</span>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                    <span style={{ fontSize: 12.5, fontWeight: isKey ? 700 : 500, color: isKey ? C.white : C.text }}>{item.session}</span>
                    {item.speaker && <Tag color={item.ucColor || C.yellow} text={item.speaker} small />}
                    {hasGap && <Tag color={C.blue} text="GAP FIX" small />}
                    {hasIonext && <Tag color={C.green} text="IONext Platform" small />}
                  </div>
                  {isOpen && (
                    <div style={{ marginTop: 8, paddingBottom: 4 }}>
                      <div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.65, marginBottom: (hasGap || item.speakers) ? 8 : 0, whiteSpace: "pre-line" }}>
                        {item.detail}
                      </div>
                      {item.speakers && (
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: hasGap ? 8 : 0 }}>
                          {item.speakers.map((sp, si2) => (
                            <span key={si2} style={{ fontSize: 10, padding: "2px 8px", borderRadius: 3, background: "rgba(255,255,255,0.06)", color: C.text, fontFamily: "'JetBrains Mono', monospace" }}>{sp}</span>
                          ))}
                        </div>
                      )}
                      {hasGap && (
                        <div style={{ fontSize: 11, color: C.blue, lineHeight: 1.5, background: C.blueGlow, padding: "6px 10px", borderRadius: 5, borderLeft: `2px solid ${C.blue}` }}>
                          \u{F527} {item.gap}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ))}

      <div style={{ marginTop: 12, padding: "10px 14px", background: "rgba(255,255,255,0.02)", borderRadius: 6, display: "flex", flexWrap: "wrap", gap: 14, fontSize: 10, color: C.muted }}>
        <span>\u2605 = Key conversion moment</span>
        <span>\u{F527} = Gap fix integrated</span>
        <span style={{ color: C.green }}>\u25CF IONext Platform touchpoint</span>
        <span>Click any row to expand details</span>
      </div>
    </div>
  );
}

function KPITab() {
  const metrics = [
    { label: "Satellite Attendance", target: "70%+", sub: "of registered", color: C.green },
    { label: "Workload Cards Filled", target: "80%+", sub: "of Satellite attendees", color: C.green },
    { label: "Satellite\u2192Core Conv.", target: "60%+", sub: "confirm for Core", color: C.yellow },
    { label: "Tier 1 (Consult)", target: "30\u201340%", sub: "of Core attendees", color: C.blue },
    { label: "Tier 2 (Pilot Form)", target: "15\u201320%", sub: "of Core attendees", color: C.blue },
    { label: "Tier 3 (Procure)", target: "5\u201310%", sub: "of Core attendees", color: C.red },
    { label: "GPU Opportunities", target: "10\u201320", sub: "8\u201332 GPU each, 90 days", color: C.green },
  ];

  return (
    <div>
      <Sec icon="\u{1F4C8}" title="Success Metrics" sub="Track against the 10\u201320 qualified GPU opportunity target" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 10, marginBottom: 32 }}>
        {metrics.map((m, i) => (
          <div key={i} style={{ background: C.card, borderRadius: 8, padding: "16px 14px", textAlign: "center", borderBottom: `2px solid ${m.color}` }}>
            <div style={{ fontSize: 24, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: m.color }}>{m.target}</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.white, marginTop: 2 }}>{m.label}</div>
            <div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>{m.sub}</div>
          </div>
        ))}
      </div>

      <Sec icon="\u{1F3AF}" title="3-Tier Commitment Menu" sub="Structured, trackable actions replace vague verbal declarations" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 12, marginBottom: 32 }}>
        {[
          { tier: "Tier 1", label: "\"I want to explore\"", action: "Book 30-min IONext consultation via QR. Platform trial continues (14 days).", target: "30\u201340%", color: C.green, bg: C.greenGlow },
          { tier: "Tier 2", label: "\"I want to pilot\"", action: "Submit Pilot Request Form (use case, GPU count from sizing exercise, timeline). IONext delivers sizing proposal in 5 business days.", target: "15\u201320%", color: C.yellow, bg: C.yellowGlow },
          { tier: "Tier 3", label: "\"I'm ready to procure\"", action: "Meet IONext + Festino on-site for quotation & PO path. 15% off first 3 months (valid 30 days).", target: "5\u201310%", color: C.blue, bg: C.blueGlow },
        ].map(t => (
          <div key={t.tier} style={{ background: t.bg, border: `1px solid ${t.color}33`, borderRadius: 8, padding: 18 }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: t.color, fontWeight: 700, marginBottom: 3 }}>{t.tier}</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: C.white, marginBottom: 8 }}>{t.label}</div>
            <div style={{ fontSize: 12, color: C.text, lineHeight: 1.6, marginBottom: 10 }}>{t.action}</div>
            <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: t.color }}>Target: {t.target} of Core attendees</div>
          </div>
        ))}
      </div>

      <Sec icon="\u{1F5D3}" title="90-Day Post-Event Cadence" sub="Events generate intent \u2014 follow-up converts it" />
      <div style={{ background: C.card, borderRadius: 10, padding: 18 }}>
        {[
          { day: "D1\u20133", action: "Thank-you email + event recap + recordings", owner: "Marketing", color: C.green },
          { day: "D3\u20135", action: "Personalized sizing proposal for Tier 2 & 3 leads (from workshop output)", owner: "Solutions", color: C.green },
          { day: "W2", action: "Technical deep-dive call \u2014 use case architecture review with assigned expert", owner: "CTO / SE", color: C.yellow },
          { day: "W2", action: "Workload ID Card follow-up: \u201CYour use case was X \u2014 here\u2019s your custom sizing\u201D", owner: "Solutions", color: C.yellow },
          { day: "W3\u20134", action: "Pilot environment provisioning on IONext platform (14-day trial \u2192 paid pilot)", owner: "Platform Ops", color: C.blue },
          { day: "D30", action: "Pilot kick-off review \u2014 are workloads running? First usage metrics.", owner: "IONext + Festino", color: C.blue },
          { day: "D45", action: "Mid-pilot check-in \u2014 usage data, optimization suggestions, scaling discussion", owner: "Solutions", color: C.purple },
          { day: "D60", action: "Expansion discussion \u2014 additional GPUs, new use cases, multi-department rollout", owner: "CCO + Festino", color: C.purple },
          { day: "D90", action: "Production contract conversion / quotation finalization / PO submission", owner: "Procurement", color: C.red },
        ].map((step, i, arr) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "56px 1fr 100px", gap: 14, alignItems: "center", padding: "9px 0", borderBottom: i < arr.length - 1 ? `1px solid ${C.line}` : "none" }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 700, color: step.color }}>{step.day}</span>
            <span style={{ fontSize: 12, color: C.text, lineHeight: 1.4 }}>{step.action}</span>
            <span style={{ fontSize: 10, color: C.muted, background: "rgba(255,255,255,0.05)", padding: "2px 7px", borderRadius: 3, textAlign: "center" }}>{step.owner}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Sec({ icon, title, sub }) {
  return (
    <div style={{ marginBottom: 12, marginTop: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
        <span style={{ fontSize: 14 }}>{icon}</span>
        <h3 style={{ fontSize: 15, fontWeight: 700, margin: 0, color: C.white }}>{title}</h3>
      </div>
      {sub && <p style={{ fontSize: 11, color: C.muted, margin: "2px 0 0 21px" }}>{sub}</p>}
    </div>
  );
}

function Tag({ color, text, small }) {
  return (
    <span style={{
      fontSize: small ? 9 : 11, fontFamily: "'JetBrains Mono', monospace",
      color, background: `${color}18`, padding: small ? "1px 6px" : "3px 10px",
      borderRadius: 3, fontWeight: 600, whiteSpace: "nowrap",
    }}>{text}</span>
  );
}

function getTypeStyle(type) {
  const map = {
    logistics: { bg: "rgba(148,163,184,0.10)", border: "#475569", text: "#8B9DB5" },
    plenary: { bg: "rgba(45,181,78,0.08)", border: "#2DB54E", text: "#2DB54E" },
    parallel: { bg: "rgba(245,166,35,0.08)", border: "#F5A623", text: "#F5A623" },
    conversion: { bg: "rgba(66,165,245,0.12)", border: "#42A5F5", text: "#42A5F5" },
    usecase: { bg: "rgba(245,166,35,0.08)", border: "#F5A623", text: "#F5A623" },
    converge: { bg: "rgba(45,181,78,0.08)", border: "#2DB54E", text: "#2DB54E" },
    inspire: { bg: "rgba(245,166,35,0.08)", border: "#F5A623", text: "#F5A623" },
    activate: { bg: "rgba(66,165,245,0.10)", border: "#42A5F5", text: "#42A5F5" },
    commit: { bg: "rgba(239,83,80,0.10)", border: "#EF5350", text: "#EF5350" },
  };
  return map[type] || map.logistics;
}
