import { useState } from "react";

const C = {
  bg: "#0F1923",
  bgDeep: "#0B1219",
  card: "#172331",
  cardSubtle: "rgba(255,255,255,0.025)",
  green: "#2DB54E",
  greenDim: "rgba(45,181,78,0.12)",
  yellow: "#F5A623",
  yellowDim: "rgba(245,166,35,0.10)",
  blue: "#42A5F5",
  blueDim: "rgba(66,165,245,0.10)",
  red: "#EF5350",
  redDim: "rgba(239,83,80,0.08)",
  purple: "#AB7CE6",
  purpleDim: "rgba(171,124,230,0.10)",
  teal: "#26A69A",
  tealDim: "rgba(38,166,154,0.10)",
  white: "#FFFFFF",
  text: "#E2E8F0",
  textMuted: "#8899AA",
  textDim: "#5A6B7C",
  border: "rgba(255,255,255,0.06)",
};

const useCases = [
  { id: "fr", name: "Face Recognition", expert: "Nodeflux.ai", icon: "FR", color: C.green,
    corpAngle: "Business ROI, compliance impact, and risk reduction from deploying FR in enterprise security and operations",
    buildAngle: "GPU architecture, model pipeline, NVIDIA optimization, and production deployment lessons",
    coreDemo: "Live face detection on L40S - attendees see inference speed and accuracy in real-time on IONext platform" },
  { id: "stt", name: "LLM Speech-to-Text", expert: "Meeting.ai", icon: "STT", color: C.yellow,
    corpAngle: "Meeting intelligence automation - efficiency gains, decision audit trails, and organizational impact",
    buildAngle: "Speech-to-text pipeline: model selection, fine-tuning for Bahasa Indonesia, latency optimization",
    coreDemo: "Live transcription demo - attendees speak, see real-time STT output powered by open model on GPU" },
  { id: "idp", name: "LLM Intelligent Document Processing", expert: "Feedloop / Pitjarus", icon: "IDP", color: C.blue,
    corpAngle: "Document automation ROI - processing speed, error reduction, and cost savings vs. manual workflows",
    buildAngle: "IDP technical stack: OCR + LLM pipeline, GPU inference optimization, and accuracy benchmarks (the parity data)",
    coreDemo: "Upload a document, watch it get parsed - attendees run IDP on IONext sandbox with their own sample docs" },
  { id: "chat", name: "LLM Chatbot with Agentic AI", expert: "Kata.ai / Cekat.ai", icon: "BOT", color: C.purple,
    corpAngle: "Operational impact: customer service transformation, cost-per-interaction reduction, agentic workflow ROI",
    buildAngle: "Agentic architecture: LLM orchestration, tool-calling, RAG integration, and open vs. closed model trade-offs",
    coreDemo: "Build a simple agentic chatbot on IONext - attendees configure an agent, connect tools, test live" },
  { id: "pa", name: "Predictive Analytics / Forecast", expert: "Pitjarus", icon: "PA", color: C.teal,
    corpAngle: "Business case: demand forecasting, inventory optimization, revenue impact, and production deployment journey",
    buildAngle: "Model development, retraining pipeline, GPU-accelerated training, failure recovery, and infra sizing",
    coreDemo: "Run a forecast model on sample retail data - attendees see training to inference cycle on GPU" },
];

const satelliteRundown = [
  { phase: "OPENING PLENARY", phaseColor: C.green, phaseSub: "All attendees together", items: [
    { time: "08:00-08:20", dur: "20m", session: "Registration & Welcome Coffee", note: "Networking. Hand out Workload ID Cards (pre-printed). Pre-reg survey data already collected - badges color-coded by AI maturity level.", type: "logistics", fix: "Gap #1 applied: Survey deployed at registration. Badges coded by segment. Speakers briefed." },
    { time: "08:20-08:35", dur: "15m", session: "Opening Remarks", note: "Frame the arc: \"Today you explore real production AI. Next week, you build it yourself on live GPUs.\" Every attendee leaves with a use case to bring to Core Event.", type: "plenary", speaker: "MC + IONext CEO (Mohamad Fachri)" },
    { time: "08:35-08:55", dur: "20m", session: "Context Setting: Why Production AI, Why Now", note: "IDC 33.6% CAGR data, sovereignty constraints, cloud cost asymmetry. End with: \"The performance gap has closed. The only question is where you run it.\"", type: "plenary", speaker: "IONext CCO (Jaka Wiradisuria) or Guest" },
  ]},
  { phase: "PARALLEL SESSIONS - Corporate x Builder", phaseColor: C.yellow, phaseSub: "Attendees choose track based on role / badge segment", items: [
    { time: "09:00-09:05", dur: "5m", session: "Track Opening & Moderator Introduction", note: "Both tracks start simultaneously. Ground rules set.", type: "parallel" },
    { time: "09:05-09:35", dur: "30m", session: "Use Case #1: Face Recognition", note: "25 min presentation + 5 min audience reflection", type: "usecase", uc: "fr",
      corpNote: "Nodeflux presents: business outcomes, ROI & compliance impact from enterprise FR deployment",
      buildNote: "Nodeflux presents: GPU architecture, model pipeline, NVIDIA optimization & deployment lessons" },
    { time: "09:35-10:05", dur: "30m", session: "Use Case #2: LLM Speech-to-Text", note: "25 min presentation + 5 min audience reflection", type: "usecase", uc: "stt",
      corpNote: "Meeting.ai presents: meeting intelligence automation - efficiency gains & organizational impact",
      buildNote: "Meeting.ai presents: STT pipeline, model fine-tuning for Bahasa Indonesia, latency optimization" },
    { time: "10:05-10:15", dur: "10m", session: "Lightning Talk: Open Model Economics", note: "IONext presents benchmarking data: accuracy parity (OCR benchmark), 2.7s vs 6.8-12s latency, 70% cost savings. \"Same accuracy. Faster. Cheaper.\"", type: "lightning",
      speaker: "IONext CTO (Tio Pramayudi)",
      fix: "Gap #2 applied: Economics lightning talk inserted as consideration-to-intent pivot" },
    { time: "10:15-10:45", dur: "30m", session: "Use Case #3: Intelligent Document Processing", note: "25 min presentation + 5 min audience reflection", type: "usecase", uc: "idp",
      corpNote: "Feedloop/Pitjarus presents: document automation ROI, processing speed gains, cost savings",
      buildNote: "Feedloop/Pitjarus presents: IDP tech stack, OCR+LLM pipeline, GPU inference benchmarks" },
    { time: "10:45-11:10", dur: "25m", session: "Use Case #4: Chatbot & Agentic AI", note: "20 min presentation + 5 min audience reflection", type: "usecase", uc: "chat",
      corpNote: "Kata.ai/Cekat.ai presents: customer service transformation, cost reduction, agentic workflow ROI",
      buildNote: "Kata.ai/Cekat.ai presents: agentic architecture, LLM orchestration, RAG, open vs closed trade-offs" },
  ]},
  { phase: "COMBINED SESSION - Debrief & Qualification", phaseColor: C.blue, phaseSub: "All attendees reconvene - this is where intent is captured", items: [
    { time: "11:10-11:20", dur: "10m", session: "Regroup & Transition", note: "Attendees return to plenary. Quick energizer.", type: "logistics" },
    { time: "11:20-11:35", dur: "15m", session: "Cross-Session Shareback", note: "1-2 reps from each track share their top insight. Creates peer connection across corporate and builder perspectives.", type: "plenary" },
    { time: "11:35-12:00", dur: "25m", session: ">> Workload Identification Exercise", note: "EVERY attendee completes their Workload ID Card:\n(1) Which use case resonated most?\n(2) What is your current approach?\n(3) What would change with local GPU?\n(4) Estimated scale / timeline\n\nCards collected - this is your lead artifact AND their ticket to Core Event.", type: "conversion",
      fix: "Gap #3 applied: Structured conversion gate replaces informal Q&A" },
    { time: "12:00-12:15", dur: "15m", session: "Core Event Preview & CTA", note: "\"Bring your Workload ID Card - next week, you will build your use case on live GPUs using the IONext platform. Hands-on, with AI dev experts beside you.\" Confirm attendance via QR.", type: "plenary",
      extra: "Bridge: Within 24h, each attendee receives personalized follow-up with their card data" },
    { time: "12:15-13:00", dur: "45m", session: "Closing Remarks & Lunch", note: "Official close. Lunch + networking. IONext team available for 1-on-1 exploratory conversations.", type: "logistics",
      extra: "Pitjarus Predictive Analytics showcased as a lunch talk / demo corner - the 5th use case gets its spotlight here" },
  ]},
];

const coreRundown = [
  { phase: "PHASE 1: CONVERGE - Reconnect & Elevate", phaseColor: C.green, phaseSub: "Make the vision tangible, reduce fear, elevate aspiration", items: [
    { time: "08:00-08:20", dur: "20m", session: "Registration & Welcome Coffee", note: "Collect Workload ID Cards from Satellite alumni. New attendees receive blank card + quick brief. IONext platform demo stations visible in the hall - all 5 use cases running live.", type: "logistics" },
    { time: "08:20-08:45", dur: "25m", session: "Opening Keynote: Where We Are, Where We're Going", note: "Big picture AI landscape in Indonesia. Thread the 5 use cases into the narrative: FR, STT, IDP, Agentic AI, Predictive Analytics - these are the production workloads driving real GPU demand.", type: "converge", speaker: "IONext CEO (Mohamad Fachri) or Senior Industry Leader" },
    { time: "08:45-09:00", dur: "15m", session: "Satellite Alumni Spotlight", note: "3 brief (3-min) sharebacks from Satellite attendees - what they heard, what resonated, what they want to build. Social proof + continuity from Week 2.", type: "converge" },
    { time: "09:00-09:25", dur: "25m", session: "State of Play Address", note: "NVIDIA validates: sovereign AI thesis, open model trajectory, L40S & RTX PRO 6000 as the right compute for Indonesia's production AI moment. Ecosystem endorsement, not product pitch.", type: "converge", speaker: "NVIDIA Representative" },
  ]},
  { phase: "PHASE 2: INSPIRE - Build Conviction Through Stories", phaseColor: C.yellow, phaseSub: "Use case experts from Satellite return as speakers and panelists", items: [
    { time: "09:25-10:05", dur: "40m", session: "Customer/Practitioner Keynote: AI in Production", note: "Real org, real AI implementation, real results. Ideally from a name on IONext's client list (PLN, Astra, BRI). Cover at least 2 of the 5 use cases in production context.", type: "inspire", speaker: "Enterprise Client (TBC)" },
    { time: "10:05-10:55", dur: "50m", session: "Panel: \"What We Learned in the Trenches\"", note: "Panel of use case experts from Satellite - now discussing cross-cutting lessons: failures, recovery, GPU sizing decisions, open model migration stories. Moderated for practical cost, timeline, and infra specifics.", type: "inspire",
      speaker: "Nodeflux + Meeting.ai + Feedloop/Pitjarus + Kata.ai/Cekat.ai + Pitjarus",
      extra: "Satellite speakers return as panelists = continuity between events, deeper trust" },
    { time: "10:55-11:25", dur: "30m", session: "Analyst/Expert POV + IONext Platform Introduction", note: "External validation: ROI benchmarks, adoption trends, TCO frameworks. Then IONext platform walkthrough - show exactly what attendees will use in workshop: JupyterLab, GPU dashboard, deployment pipeline. \"This is where you build this afternoon.\"", type: "inspire",
      speaker: "Industry Analyst + IONext CTO (Tio Pramayudi)" },
  ]},
  { phase: "ISHOMA", phaseColor: C.textMuted, phaseSub: "Prayer + lunch + early hands-on exploration", items: [
    { time: "11:25-12:40", dur: "75m", session: "ISHOMA Break (Sholat Dzuhur + Lunch)", note: "Set up 1-on-1 consultation corners with IONext solutions team, Festino, and use case experts. Demo stations running all 5 use cases on IONext platform.", type: "logistics",
      extra: "IONext platform demo stations open: FR, STT, IDP, Chatbot, Predictive - early hands-on exploration before workshop",
      fix: "Gap #4 applied: ISHOMA trimmed from 90 to 75 min to expand workshop" },
  ]},
  { phase: "PHASE 3: ACTIVATE - Hands-On Workshop on IONext Platform", phaseColor: C.blue, phaseSub: "Attendees build their use case on real GPU infra via ionext.ai", items: [
    { time: "12:40-12:50", dur: "10m", session: "Workshop Kickoff & IONext Platform Access", note: "Every attendee receives IONext platform credentials (pre-provisioned accounts). Quick orientation: JupyterLab, GPU instance selection (L40S / RTX PRO 6000), pre-configured notebooks. IONext AI dev experts stationed at every table cluster.", type: "activate",
      speaker: "IONext Head of Product (Indra Nugraha) + Dev Expert Team",
      fix: "Gap #4 applied: Real platform access - attendees build on actual infra, not a simulation" },
    { time: "12:50-13:25", dur: "35m", session: ">> EXPLORE: Build Your Use Case on Live GPUs", note: "Attendees choose 1 of 5 pre-configured notebooks:\n\n[FR] Face Recognition (Nodeflux pipeline)\n[STT] Speech-to-Text (Meeting.ai pipeline)\n[IDP] Document Processing (Feedloop/Pitjarus pipeline)\n[BOT] Agentic Chatbot (Kata.ai/Cekat.ai pipeline)\n[PA] Predictive Analytics (Pitjarus pipeline)\n\nRun inference on L40S/RTX PRO 6000. IONext dev experts assist hands-on.", type: "activate",
      extra: "This IS the IONext product experience - attendees are using the actual platform they would purchase" },
    { time: "13:25-13:50", dur: "25m", session: ">> APPLY: Map to Your Organization", note: "Guided worksheet (physical + digital):\n- What data do you have?\n- What workflow does this replace?\n- Who benefits? What is your current cost?\n\nPair with neighbor for peer validation. IONext dev experts help translate use case to technical architecture on the platform.", type: "activate" },
    { time: "13:50-14:30", dur: "40m", session: ">> SIZE: GPU Sizing Calculator + Cost Estimate on IONext", note: "IONext on-platform sizing tool. Attendees input: use case type, data volume, concurrency needs, latency requirements.\n\nOutput: recommended GPU config (L40S vs RTX PRO 6000), estimated monthly cost on IONext, projected ROI vs current approach.\n\nTHIS IS THE NUMBER THEY TAKE TO THEIR CFO.", type: "activate",
      fix: "Gap #4 applied: Workshop expanded to 95 min total (was 60). SIZE gets 40 min with real calculator" },
  ]},
  { phase: "PHASE 4: COMMIT - From Confidence to Purchase Readiness", phaseColor: C.red, phaseSub: "The IONext account is already active - remove final barriers", items: [
    { time: "14:30-14:50", dur: "20m", session: "\"What's Holding You Back\" - Open Q&A with Advisors", note: "IONext + NVIDIA + Festino + use case experts on stage. Address cost, sovereignty, migration, technical, and organizational objections in a safe peer environment.", type: "commit",
      speaker: "Panel: IONext + NVIDIA + Festino + Select Experts" },
    { time: "14:50-15:05", dur: "15m", session: "Closing Keynote: The Next 90 Days", note: "Frame the journey ahead. Present the 3-tier commitment menu. Event-exclusive pilot pricing (e.g. 15% off first 3 months, valid 30 days). \"Your IONext account is already active. Your notebook is saved. The only step left is to scale it.\"", type: "commit",
      speaker: "IONext CEO (Mohamad Fachri)" },
    { time: "15:05-15:15", dur: "10m", session: ">> Commitment Prompt (3 Tiers)", note: "Live on screen with counter:\n\nTier 1 - \"I want to explore\": Book 30-min consultation (QR code)\nTier 2 - \"I want to pilot\": Submit Pilot Request Form (use case, GPU count, timeline) -> IONext delivers sizing proposal in 5 days\nTier 3 - \"I'm ready to procure\": Meet IONext + Festino on-site NOW -> quotation path\n\nLive counter displayed. Social proof accelerates decisions.", type: "commit",
      fix: "Gap #5 applied: Tiered commitment replaces verbal declaration. Gap #6: 90-day cadence kicks off here" },
    { time: "15:15-15:30", dur: "15m", session: "Closing Remarks & On-Site Consultations", note: "MC closes officially. IONext + Festino team stays for Tier 2 and Tier 3 conversations. Use case experts available for deep-dives.", type: "logistics",
      extra: "Attendees keep IONext platform access for 7 days post-event to continue exploring and building" },
  ]},
];

const tabList = [
  { label: "Overview", icon: "O" },
  { label: "Satellite - Week 2", icon: "S" },
  { label: "Core - Week 3", icon: "C" },
  { label: "Use Cases & Experts", icon: "U" },
  { label: "KPIs & Follow-Up", icon: "K" },
];

const typeStyles = {
  logistics: { accent: C.textMuted },
  plenary: { accent: C.green },
  parallel: { accent: C.yellow },
  usecase: { accent: C.purple },
  lightning: { accent: C.yellow },
  conversion: { accent: C.blue },
  converge: { accent: C.green },
  inspire: { accent: C.yellow },
  activate: { accent: C.blue },
  commit: { accent: C.red },
};

export default function App() {
  const [tab, setTab] = useState(0);
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(180deg, " + C.bg + " 0%, " + C.bgDeep + " 100%)",
      color: C.text,
      fontFamily: "'DM Sans', system-ui, -apple-system, sans-serif",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <div style={{
        borderBottom: "1px solid " + C.border,
        background: "rgba(15,25,35,0.97)",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "18px 28px 0" }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: 2.5, color: C.green, textTransform: "uppercase", fontWeight: 600 }}>
            NVIDIA x IONext x ASRock Rack x Festino
          </span>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: "4px 0 2px", letterSpacing: -0.3 }}>
            AI Production at Scale: <span style={{ color: C.green }}>Indonesia 2026</span>
          </h1>
          <p style={{ color: C.textMuted, fontSize: 12.5, margin: "0 0 14px" }}>
            Event Conversion Strategy, Rundown & Preparation Board
          </p>
          <div style={{ display: "flex", gap: 2, overflowX: "auto" }}>
            {tabList.map(function(t, i) {
              return (
                <button key={i} onClick={function() { setTab(i); }} style={{
                  padding: "8px 14px",
                  background: tab === i ? C.card : "transparent",
                  border: "none",
                  borderTop: tab === i ? "2px solid " + C.green : "2px solid transparent",
                  borderRadius: "6px 6px 0 0",
                  color: tab === i ? C.white : C.textDim,
                  fontFamily: "inherit",
                  fontSize: 12,
                  fontWeight: tab === i ? 600 : 400,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}>
                  <span style={{
                    width: 18, height: 18, borderRadius: 3,
                    background: tab === i ? C.green : "rgba(255,255,255,0.08)",
                    color: tab === i ? C.bg : C.textDim,
                    fontSize: 10, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace",
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                  }}>{t.icon}</span>
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div style={{ padding: "20px 28px 60px", maxWidth: 1100, margin: "0 auto" }}>
        {tab === 0 && <OverviewTab />}
        {tab === 1 && <RundownTab data={satelliteRundown} title="Satellite Event" venue="Apple Entrepreneur Institute, Autograph Tower 51F, Thamrin Nine" date="Week 2, April 2026 | 08:00-13:00 WIB" goal="Interest > Consideration > Intent" capacity="50-100 pax | 2 parallel tracks" />}
        {tab === 2 && <RundownTab data={coreRundown} title="Core Event" venue="PosBloc, Jakarta" date="Week 3, April 2026 | 08:00-15:30 WIB" goal="Intent > Evaluation > Purchase" capacity="100-200 pax | Single track + hands-on workshop on IONext" />}
        {tab === 3 && <UseCaseTab />}
        {tab === 4 && <KPITab />}
      </div>
    </div>
  );
}

function Sec(props) {
  return (
    <div style={{ marginBottom: 12, marginTop: 26, paddingBottom: 8, borderBottom: "1px solid " + C.border }}>
      <h3 style={{ fontSize: 14, fontWeight: 700, margin: 0, color: C.white }}>{props.title}</h3>
      {props.sub && <p style={{ fontSize: 11.5, color: C.textMuted, margin: "3px 0 0" }}>{props.sub}</p>}
    </div>
  );
}

function Tag(props) {
  var bg = props.filled ? props.color : props.color + "18";
  var fg = props.filled ? "#111" : props.color;
  return (
    <span style={{
      fontSize: 9.5, fontFamily: "'JetBrains Mono', monospace", fontWeight: 600,
      color: fg, background: bg,
      padding: "2px 6px", borderRadius: 3, whiteSpace: "nowrap", lineHeight: "17px",
      display: "inline-block",
    }}>{props.text}</span>
  );
}

function UCIcon(props) {
  return (
    <span style={{
      width: 26, height: 26, borderRadius: 5,
      background: props.color + "22",
      color: props.color,
      fontSize: 9, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace",
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0,
    }}>{props.label}</span>
  );
}

function OverviewTab() {
  var funnel = [
    { label: "Awareness", color: "#6B8F54", w: 50, where: "Pre-Event", how: "Registration + 5-question survey (AI maturity, infra, use case, role, timeline)" },
    { label: "Interest", color: "#C9A03E", w: 43, where: "Satellite", how: "5 use case showcases: FR, STT, IDP, Agentic Chatbot, Predictive Analytics" },
    { label: "Consideration", color: "#B8723A", w: 36, where: "Satellite", how: "Open Model Economics lightning talk + ROI data from each use case" },
    { label: "Intent", color: "#3A9E98", w: 29, where: "Sat > Core", how: "Workload ID Exercise - every attendee declares a use case on a card" },
    { label: "Evaluation", color: "#4A8FD4", w: 22, where: "Core", how: "Build on IONext platform: live GPUs, real notebooks, sizing calculator" },
    { label: "Purchase", color: "#9B6CC4", w: 13, where: "Core", how: "3-tier commit + pilot request + event-exclusive pricing + quotation" },
  ];

  return (
    <div>
      <Sec title="Conversion Funnel" sub="Each event stage mapped to a clear conversion objective" />
      <div style={{ background: C.card, borderRadius: 10, padding: "20px 18px 14px", marginBottom: 8 }}>
        {funnel.map(function(s, i) {
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
              <div style={{
                width: s.w + "%", minWidth: 120,
                background: "linear-gradient(90deg, " + s.color + "DD, " + s.color + "55)",
                borderRadius: 5, padding: "6px 11px",
                display: "flex", alignItems: "center", justifyContent: "space-between",
              }}>
                <span style={{ fontWeight: 600, fontSize: 12, color: C.white }}>{s.label}</span>
                <Tag text={s.where} color={C.white} />
              </div>
              <span style={{ fontSize: 11, color: C.textMuted, flex: 1, minWidth: 0 }}>{s.how}</span>
            </div>
          );
        })}
        <div style={{ display: "flex", gap: 12, fontSize: 11, color: C.textMuted, borderTop: "1px solid " + C.border, paddingTop: 10, marginTop: 10 }}>
          <span><strong style={{ color: C.green }}>Satellite = Marketing Engine</strong> (Interest to Intent)</span>
          <span style={{ color: C.border }}>|</span>
          <span><strong style={{ color: C.blue }}>Core = Sales Engine</strong> (Intent to Purchase)</span>
        </div>
      </div>

      <Sec title="6 Gaps Identified & Fixed" sub="All fixes integrated directly into the rundowns - check Satellite & Core tabs for exact placement" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: 10 }}>
        {[
          { n: 1, t: "No Pre-Event Qualification", f: "5-question survey at registration. Badges color-coded. Speakers briefed on audience composition.", w: "Pre-Event", c: C.green },
          { n: 2, t: "Use Case Overload = Fatigue", f: "4 parallel use cases (30 min) + economics lightning talk. 5th use case as lunch demo corner at Satellite; all 5 featured at Core.", w: "Satellite", c: C.yellow },
          { n: 3, t: "No Conversion Gate at Satellite", f: "Workload ID Exercise: every attendee fills a card. Card = Core Event ticket + lead artifact.", w: "Satellite", c: C.blue },
          { n: 4, t: "Core Workshop Too Short (was 60m)", f: "Expanded to 95 min. Real IONext platform with live GPU access. SIZE layer gets 40 min with actual cost calculator.", w: "Core", c: C.blue },
          { n: 5, t: "Verbal Commitment = Low Follow-Through", f: "3-tier menu: consult (QR) / pilot form / procurement meeting. Live counter + 30-day event-exclusive pilot pricing.", w: "Core", c: C.red },
          { n: 6, t: "No Post-Event Conversion Cadence", f: "90-day sequence with defined owners. 7-day post-event IONext access. Tier-based nurture tracks.", w: "Post-Event", c: C.green },
        ].map(function(g) {
          return (
            <div key={g.n} style={{ background: C.card, borderRadius: 8, padding: "12px 14px", borderLeft: "3px solid " + g.c }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: C.white }}>#{g.n} {g.t}</span>
                <Tag text={g.w} color={g.c} />
              </div>
              <p style={{ fontSize: 11.5, color: C.textMuted, margin: 0, lineHeight: 1.5 }}>{g.f}</p>
            </div>
          );
        })}
      </div>

      <Sec title="IONext Platform as Conversion Engine" sub="Not just mentioned - it IS the hands-on experience that drives Evaluation to Purchase" />
      <div style={{ background: C.card, borderRadius: 10, padding: "16px 18px", borderLeft: "3px solid " + C.green }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 12 }}>
          {[
            { s: "Lunch Demo Stations", d: "All 5 use cases live on IONext during ISHOMA" },
            { s: "Platform Credentials", d: "Pre-provisioned accounts: JupyterLab, GPU dashboard, notebooks" },
            { s: "Build on Real Infra", d: "L40S / RTX PRO 6000 via IONext - this IS the product" },
            { s: "Sizing Calculator", d: "On-platform: input params -> GPU config + monthly cost + ROI" },
            { s: "7-Day Post-Event Access", d: "Momentum continues - platform stays active after event" },
          ].map(function(s, i) {
            return (
              <div key={i}>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: C.green, marginBottom: 2 }}>{s.s}</div>
                <div style={{ fontSize: 11, color: C.textMuted, lineHeight: 1.45 }}>{s.d}</div>
              </div>
            );
          })}
        </div>
      </div>

      <Sec title="Strategic Amplifiers" sub="Cross-cutting plays that increase conversion across both events" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 10 }}>
        {[
          { t: "Satellite to Core Bridge", d: "24h follow-up: \"Your use case was IDP - next week you build it on live GPUs.\" Priority seating for alumni.", c: C.green },
          { t: "Open Model Economics Wedge", d: "Accuracy parity + 70% savings. Featured in both events as the consideration-to-intent pivot.", c: C.yellow },
          { t: "NVIDIA Credibility Anchor", d: "Sovereign AI validation at Satellite. Technical authority at Core. Ecosystem endorsement.", c: C.blue },
          { t: "Peer Proof from Client Logos", d: "PLN, Astra, BRI, Unilever. Get 2-3 to share on stage. Peers buy because peers are doing it.", c: C.teal },
        ].map(function(p, i) {
          return (
            <div key={i} style={{ background: C.card, borderRadius: 8, padding: "13px 14px", borderTop: "2px solid " + p.c }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.white, margin: "0 0 4px" }}>{p.t}</div>
              <div style={{ fontSize: 11, color: C.textMuted, lineHeight: 1.5 }}>{p.d}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RundownTab(props) {
  var data = props.data;
  var expanded = useState(null);
  var expandedKey = expanded[0];
  var setExpanded = expanded[1];

  return (
    <div>
      <div style={{ marginBottom: 18 }}>
        <h2 style={{ fontSize: 19, fontWeight: 700, margin: "0 0 4px" }}>{props.title}</h2>
        <p style={{ color: C.textMuted, fontSize: 12, margin: "0 0 2px" }}>{props.venue}</p>
        <p style={{ color: C.textMuted, fontSize: 12, margin: "0 0 6px" }}>{props.date} | {props.capacity}</p>
        <Tag text={"Goal: " + props.goal} color={C.green} filled={true} />
      </div>

      {data.map(function(phase, pi) {
        return (
          <div key={pi} style={{ marginBottom: 16 }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "7px 12px",
              background: phase.phaseColor + "12",
              borderRadius: "7px 7px 0 0",
              borderBottom: "2px solid " + phase.phaseColor + "40",
            }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: phase.phaseColor, flexShrink: 0 }} />
              <div>
                <span style={{ fontSize: 11.5, fontWeight: 700, color: phase.phaseColor, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 0.3 }}>{phase.phase}</span>
                {phase.phaseSub && <span style={{ fontSize: 10.5, color: C.textDim, marginLeft: 8 }}>{phase.phaseSub}</span>}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {phase.items.map(function(item, ii) {
                var st = typeStyles[item.type] || typeStyles.logistics;
                var isKey = item.session.indexOf(">>") === 0;
                var isUC = item.type === "usecase";
                var uc = isUC ? useCases.find(function(u) { return u.id === item.uc; }) : null;
                var key = pi + "-" + ii;
                var isExp = expandedKey === key;

                return (
                  <div key={ii}
                    onClick={isUC ? function() { setExpanded(isExp ? null : key); } : undefined}
                    style={{
                      background: isKey ? st.accent + "0C" : C.cardSubtle,
                      borderLeft: "3px solid " + (isKey ? st.accent : "transparent"),
                      padding: "9px 12px",
                      cursor: isUC ? "pointer" : "default",
                    }}>
                    <div style={{ display: "flex", gap: 8, alignItems: "start" }}>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.textDim, paddingTop: 1, minWidth: 78, flexShrink: 0 }}>{item.time}</span>
                      <div style={{ minWidth: 44, flexShrink: 0 }}>
                        <Tag text={item.dur} color={st.accent} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 5, flexWrap: "wrap" }}>
                          {uc && <UCIcon label={uc.icon} color={uc.color} />}
                          <span style={{ fontSize: 12.5, fontWeight: isKey ? 700 : 500, color: isKey ? C.white : C.text }}>{item.session}</span>
                          {isUC && uc && <Tag text={uc.expert} color={uc.color} filled={true} />}
                          {item.speaker && !isUC && <Tag text={item.speaker} color={C.textMuted} />}
                          {isUC && <span style={{ fontSize: 9.5, color: C.textDim, fontFamily: "'JetBrains Mono', monospace" }}>{isExp ? "[collapse]" : "[expand tracks]"}</span>}
                        </div>
                        {item.note && <p style={{ fontSize: 11.5, color: C.textMuted, margin: "3px 0 0", lineHeight: 1.5, whiteSpace: "pre-line" }}>{item.note}</p>}
                        {item.fix && <p style={{ fontSize: 10.5, color: C.red, margin: "4px 0 0", lineHeight: 1.35 }}>FIX: {item.fix}</p>}
                        {item.extra && <p style={{ fontSize: 10.5, color: C.green, margin: "4px 0 0", lineHeight: 1.35 }}>{item.extra}</p>}

                        {isUC && isExp && (
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 8 }}>
                            <div style={{ background: C.card, borderRadius: 6, padding: "9px 11px", borderTop: "2px solid " + C.yellow }}>
                              <div style={{ fontSize: 9.5, fontWeight: 700, color: C.yellow, marginBottom: 3, fontFamily: "'JetBrains Mono', monospace" }}>CORPORATE TRACK</div>
                              <p style={{ fontSize: 11, color: C.textMuted, margin: 0, lineHeight: 1.45 }}>{item.corpNote}</p>
                            </div>
                            <div style={{ background: C.card, borderRadius: 6, padding: "9px 11px", borderTop: "2px solid " + C.blue }}>
                              <div style={{ fontSize: 9.5, fontWeight: 700, color: C.blue, marginBottom: 3, fontFamily: "'JetBrains Mono', monospace" }}>BUILDER TRACK</div>
                              <p style={{ fontSize: 11, color: C.textMuted, margin: 0, lineHeight: 1.45 }}>{item.buildNote}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      <div style={{ marginTop: 12, padding: "10px 14px", background: C.cardSubtle, borderRadius: 6, display: "flex", flexWrap: "wrap", gap: 14, fontSize: 10.5 }}>
        <span style={{ color: C.textDim }}>{">>"} = Key conversion moment</span>
        <span style={{ color: C.green }}>Green text = Bonus / extra value</span>
        {data.some(function(p) { return p.items.some(function(i) { return i.type === "usecase"; }); }) && <span style={{ color: C.purple }}>Click use cases to expand track details</span>}
      </div>
    </div>
  );
}

function UseCaseTab() {
  return (
    <div>
      <Sec title="5 Use Cases Woven Across Both Events" sub="Each use case is presented at Satellite (2 angles), paneled at Core, and activated hands-on on IONext" />
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {useCases.map(function(uc) {
          return (
            <div key={uc.id} style={{ background: C.card, borderRadius: 10, padding: "16px 18px", borderLeft: "4px solid " + uc.color }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <UCIcon label={uc.icon} color={uc.color} />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: C.white }}>{uc.name}</div>
                  <Tag text={uc.expert} color={uc.color} filled={true} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                {[
                  { label: "SATELLITE | CORPORATE", color: C.yellow, text: uc.corpAngle },
                  { label: "SATELLITE | BUILDER", color: C.blue, text: uc.buildAngle },
                  { label: "CORE | HANDS-ON (IONext)", color: C.green, text: uc.coreDemo },
                ].map(function(col, i) {
                  return (
                    <div key={i} style={{ background: col.color + "0A", borderRadius: 6, padding: "9px 10px", borderTop: "2px solid " + col.color }}>
                      <div style={{ fontSize: 9, fontWeight: 700, color: col.color, marginBottom: 3, fontFamily: "'JetBrains Mono', monospace" }}>{col.label}</div>
                      <p style={{ fontSize: 11, color: C.textMuted, margin: 0, lineHeight: 1.45 }}>{col.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <Sec title="Use Case Thread: Satellite to Core" sub="How each expert's involvement spans both events" />
      <div style={{ background: C.card, borderRadius: 10, padding: "14px 16px", overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 580 }}>
          <thead>
            <tr>
              <th style={{ padding: "7px 8px", textAlign: "left", borderBottom: "1px solid " + C.border, width: 130 }}></th>
              <th style={{ padding: "7px 8px", textAlign: "left", fontSize: 10, fontWeight: 700, color: C.yellow, borderBottom: "1px solid " + C.border, fontFamily: "'JetBrains Mono', monospace" }}>Satellite (Wk 2)</th>
              <th style={{ padding: "7px 8px", textAlign: "left", fontSize: 10, fontWeight: 700, color: C.yellow, borderBottom: "1px solid " + C.border, fontFamily: "'JetBrains Mono', monospace" }}>Core Panel (Wk 3)</th>
              <th style={{ padding: "7px 8px", textAlign: "left", fontSize: 10, fontWeight: 700, color: C.green, borderBottom: "1px solid " + C.border, fontFamily: "'JetBrains Mono', monospace" }}>Core Workshop (Wk 3)</th>
            </tr>
          </thead>
          <tbody>
            {useCases.map(function(uc, i) {
              var bb = i < 4 ? "1px solid " + C.border : "none";
              return (
                <tr key={uc.id}>
                  <td style={{ padding: "7px 8px", borderBottom: bb }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <UCIcon label={uc.icon} color={uc.color} />
                      <span style={{ fontSize: 11, fontWeight: 600, color: C.white }}>{uc.name.split(" ").slice(0, 2).join(" ")}</span>
                    </div>
                  </td>
                  <td style={{ padding: "7px 8px", fontSize: 11, color: C.textMuted, borderBottom: bb }}>
                    {i < 4 ? "Parallel (30m) - " + uc.expert : "Lunch demo corner - " + uc.expert}
                  </td>
                  <td style={{ padding: "7px 8px", fontSize: 11, color: C.textMuted, borderBottom: bb }}>
                    Panelist: "Trenches" discussion
                  </td>
                  <td style={{ padding: "7px 8px", fontSize: 11, color: C.textMuted, borderBottom: bb }}>
                    Pre-configured notebook on IONext
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function KPITab() {
  return (
    <div>
      <Sec title="Success Metrics" sub="Tracking against the 10-20 qualified GPU opportunity target" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(135px, 1fr))", gap: 8, marginBottom: 8 }}>
        {[
          { l: "Sat. Attendance", v: "70%+", s: "of registered", c: C.green },
          { l: "Workload Cards", v: "80%+", s: "of Sat. attendees", c: C.green },
          { l: "Sat>Core Conv.", v: "60%+", s: "confirm Core", c: C.yellow },
          { l: "Tier 1 (Consult)", v: "30-40%", s: "of Core att.", c: C.blue },
          { l: "Tier 2 (Pilot)", v: "15-20%", s: "of Core att.", c: C.blue },
          { l: "Tier 3 (Procure)", v: "5-10%", s: "of Core att.", c: C.purple },
          { l: "GPU Opps (90d)", v: "10-20", s: "qualified leads", c: C.green },
        ].map(function(m, i) {
          return (
            <div key={i} style={{ background: C.card, borderRadius: 7, padding: "12px 10px", textAlign: "center", borderBottom: "2px solid " + m.c + "30" }}>
              <div style={{ fontSize: 20, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: i === 6 ? C.green : C.white }}>{m.v}</div>
              <div style={{ fontSize: 11, fontWeight: 600, color: C.text, marginTop: 1 }}>{m.l}</div>
              <div style={{ fontSize: 9.5, color: C.textDim }}>{m.s}</div>
            </div>
          );
        })}
      </div>

      <Sec title="3-Tier Commitment Menu" sub="Structured, trackable - replaces verbal declarations at end of Core Event" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 10 }}>
        {[
          { t: "Tier 1", l: "\"I want to explore\"", a: "Book 30-min consultation via QR. IONext dev expert walks through use case architecture on the platform.", tgt: "30-40%", c: C.green },
          { t: "Tier 2", l: "\"I want to pilot\"", a: "Submit Pilot Request Form: use case, GPU count, timeline. IONext delivers sizing proposal in 5 business days. Platform access continues.", tgt: "15-20%", c: C.yellow },
          { t: "Tier 3", l: "\"I'm ready to procure\"", a: "Meet IONext + Festino on-site NOW. Quotation path. Event-exclusive: 15% off first 3 months on IONext (valid 30 days).", tgt: "5-10%", c: C.blue },
        ].map(function(t, i) {
          return (
            <div key={i} style={{ background: t.c + "0D", border: "1px solid " + t.c + "30", borderRadius: 8, padding: "14px 16px" }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: t.c, fontWeight: 700, marginBottom: 2 }}>{t.t} | Target: {t.tgt}</div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: C.white, marginBottom: 6 }}>{t.l}</div>
              <div style={{ fontSize: 11.5, color: C.textMuted, lineHeight: 1.5 }}>{t.a}</div>
            </div>
          );
        })}
      </div>

      <Sec title="90-Day Post-Event Cadence" sub="Every lead has a defined owner, action, and milestone" />
      <div style={{ background: C.card, borderRadius: 10, padding: "14px 16px" }}>
        {[
          { d: "D1-3", a: "Thank-you email + recap + recordings + IONext platform reminder (7-day access active)", o: "IONext Marketing", c: C.green },
          { d: "D3-5", a: "Personalized sizing proposal for Tier 2 & 3 (based on calculator output from workshop)", o: "IONext Solutions", c: C.green },
          { d: "D7", a: "IONext access expires - conversion prompt: \"Continue building? Here is your pilot plan.\"", o: "IONext Product", c: C.yellow },
          { d: "W2", a: "Technical deep-dive call: use case architecture review with IONext CTO/SE", o: "IONext CTO", c: C.yellow },
          { d: "W3-4", a: "Pilot environment provisioning for committed leads", o: "IONext Platform Ops", c: C.yellow },
          { d: "D30", a: "Pilot kick-off review - are workloads running? First utilization check.", o: "IONext + Festino", c: C.blue },
          { d: "D45", a: "Mid-pilot check-in - usage data, optimization suggestions, expansion discussion", o: "IONext Solutions", c: C.blue },
          { d: "D60", a: "Expansion: additional GPUs, use cases, multi-team rollout discussion", o: "IONext CCO + Festino", c: C.blue },
          { d: "D90", a: "Production contract conversion / quotation finalization / PO processing", o: "Festino + IONext", c: C.green },
        ].map(function(s, i) {
          return (
            <div key={i} style={{
              display: "flex", gap: 10, alignItems: "center",
              padding: "8px 0",
              borderBottom: i < 8 ? "1px solid " + C.border : "none",
            }}>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 700, color: s.c, minWidth: 42, flexShrink: 0 }}>{s.d}</span>
              <span style={{ fontSize: 11.5, color: C.text, lineHeight: 1.35, flex: 1 }}>{s.a}</span>
              <span style={{ fontSize: 10, color: C.textDim, background: C.cardSubtle, padding: "2px 7px", borderRadius: 3, whiteSpace: "nowrap", flexShrink: 0 }}>{s.o}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
