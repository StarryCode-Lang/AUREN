import PageHeader from "@/components/site/page-header";

type Sys = {
  num: string;
  title: string;
  body: string;
  stats: { label: string; metric: string }[];
  diagram: React.ReactNode;
};

const SYSTEMS: Sys[] = [
  {
    num: "01", title: "NAVIGATION",
    body: "Autonomous positioning and trajectory guidance for all transit vehicles. Multi-layered beacon network with sub-meter accuracy across cislunar space.",
    stats: [{ label: "Beacon Count", metric: "48" }, { label: "Accuracy", metric: "±0.3m" }, { label: "Update Rate", metric: "100 Hz" }],
    diagram: (
      <svg viewBox="0 0 200 160" className="blueprint">
        <circle cx="100" cy="80" r="60" className="ink" /><circle cx="100" cy="80" r="30" className="ink" />
        <circle cx="100" cy="80" r="3" fill="#8A8A8E" />
        <circle cx="100" cy="20" r="3" className="ink-rule" />
        <circle cx="152" cy="110" r="3" className="ink-rule" />
        <circle cx="48" cy="110" r="3" className="ink-rule" />
        <line x1="100" y1="80" x2="100" y2="23" className="ink-soft" />
        <line x1="100" y1="80" x2="150" y2="109" className="ink-soft" />
        <line x1="100" y1="80" x2="50" y2="109" className="ink-soft" />
      </svg>
    ),
  },
  {
    num: "02", title: "COMMUNICATION",
    body: "High-bandwidth laser relay network providing continuous connectivity between Earth and all cislunar assets. Latency: 1.3s Earth-Moon.",
    stats: [{ label: "Bandwidth", metric: "100 Gbps" }, { label: "Latency", metric: "1.3s" }, { label: "Relay Nodes", metric: "12" }],
    diagram: (
      <svg viewBox="0 0 200 160" className="blueprint">
        <circle cx="40" cy="80" r="12" className="ink" /><circle cx="160" cy="80" r="12" className="ink" />
        <line x1="52" y1="80" x2="148" y2="80" className="ink-soft" strokeDasharray="4 4" />
        {[80,100,120].map((x) => <circle key={x} cx={x} cy={80} r={2} fill="#8A8A8E" />)}
        <text x="40" y="105" textAnchor="middle">EARTH</text>
        <text x="160" y="105" textAnchor="middle">MOON</text>
      </svg>
    ),
  },
  {
    num: "03", title: "ENERGY",
    body: "Distributed power generation combining solar array farms on permanently-lit crater rims with nuclear fission backup. Redundancy factor: 3x.",
    stats: [{ label: "Total Output", metric: "840 MW" }, { label: "Solar Arrays", metric: "24 km²" }, { label: "Redundancy", metric: "3×" }],
    diagram: (
      <svg viewBox="0 0 200 160" className="blueprint">
        <rect x="60" y="40" width="80" height="80" className="ink" />
        <line x1="60" y1="60" x2="140" y2="60" className="ink-soft" />
        <line x1="60" y1="80" x2="140" y2="80" className="ink-soft" />
        <line x1="60" y1="100" x2="140" y2="100" className="ink-soft" />
        <line x1="80" y1="40" x2="80" y2="120" className="ink-soft" />
        <line x1="100" y1="40" x2="100" y2="120" className="ink-soft" />
        <line x1="120" y1="40" x2="120" y2="120" className="ink-soft" />
        <line x1="100" y1="120" x2="100" y2="145" className="ink-rule" />
        <circle cx="100" cy="148" r="3" className="ink-rule" />
      </svg>
    ),
  },
  {
    num: "04", title: "LOGISTICS",
    body: "Automated cargo routing from Earth surface to lunar destination. Includes orbital rendezvous, surface transport rovers, and internal distribution network.",
    stats: [{ label: "Cargo/month", metric: "240 t" }, { label: "Rovers Active", metric: "32" }, { label: "Warehouses", metric: "8" }],
    diagram: (
      <svg viewBox="0 0 200 160" className="blueprint">
        <rect x="30" y="60" width="20" height="20" className="ink-rule" />
        <rect x="90" y="60" width="20" height="20" className="ink-rule" />
        <rect x="150" y="60" width="20" height="20" className="ink-rule" />
        <line x1="50" y1="70" x2="90" y2="70" className="ink-soft" />
        <line x1="110" y1="70" x2="150" y2="70" className="ink-soft" />
        <rect x="70" y="100" width="60" height="30" className="ink" />
        <line x1="100" y1="80" x2="100" y2="100" className="ink-soft" />
        <text x="100" y="120" textAnchor="middle">HUB</text>
      </svg>
    ),
  },
  {
    num: "05", title: "EMERGENCY",
    body: "Multi-tier emergency response system. Includes depressurization containment, radiation shelters, emergency return vehicles, and autonomous triage AI.",
    stats: [{ label: "Shelters", metric: "24" }, { label: "Evac Vehicles", metric: "6" }, { label: "Response Time", metric: "<90s" }],
    diagram: (
      <svg viewBox="0 0 200 160" className="blueprint">
        <circle cx="100" cy="80" r="50" className="ink" />
        <line x1="100" y1="30" x2="100" y2="130" className="ink-soft" />
        <line x1="50" y1="80" x2="150" y2="80" className="ink-soft" />
        <circle cx="100" cy="80" r="8" className="ink-rule" />
        <line x1="100" y1="72" x2="100" y2="88" className="ink-rule" />
        <line x1="92" y1="80" x2="108" y2="80" className="ink-rule" />
      </svg>
    ),
  },
  {
    num: "06", title: "MEDICAL",
    body: "Integrated health monitoring for all residents and transit passengers. Predictive diagnostics, telemedicine link to Earth specialists, and robotic surgery capability.",
    stats: [{ label: "Monitored", metric: "12,000" }, { label: "AI Diagnostics", metric: "99.2%" }, { label: "Surgical Bots", metric: "8" }],
    diagram: (
      <svg viewBox="0 0 200 160" className="blueprint">
        <path d="M 40 80 L 60 80 L 70 50 L 90 110 L 110 60 L 130 90 L 140 80 L 160 80" fill="none" stroke="#8A8A8E" strokeWidth="1" />
        <line x1="40" y1="80" x2="160" y2="80" stroke="#C8C8C8" strokeWidth="0.3" strokeDasharray="2 4" />
      </svg>
    ),
  },
  {
    num: "07", title: "COMPUTING",
    body: "Distributed computing cluster providing station-wide services. Edge nodes in each habitat module with central compute core in hardened underground facility.",
    stats: [{ label: "Core Nodes", metric: "128" }, { label: "Storage", metric: "12 EB" }, { label: "Uptime", metric: "99.999%" }],
    diagram: (
      <svg viewBox="0 0 200 160" className="blueprint">
        <rect x="80" y="60" width="40" height="40" className="ink-rule" />
        {[[50,40],[150,40],[50,120],[150,120]].map(([x,y],i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={4} className="ink" />
            <line x1={x+ (4 * (80-x)/Math.abs(80-x))} y1={y + (4*(60-y)/Math.abs(60-y))} x2={80-(4*(80-x)/Math.abs(80-x))} y2={60-(4*(60-y)/Math.abs(60-y))} className="ink-soft" />
          </g>
        ))}
      </svg>
    ),
  },
  {
    num: "08", title: "AI",
    body: "Station-wide autonomous intelligence layer. Manages resource allocation, predictive maintenance, traffic control, and anomaly detection. Human-in-the-loop for all critical decisions.",
    stats: [{ label: "Active Models", metric: "47" }, { label: "Decisions/day", metric: "2.4M" }, { label: "Human Override", metric: "Always" }],
    diagram: (
      <svg viewBox="0 0 200 160" className="blueprint">
        <circle cx="100" cy="80" r="20" className="ink-rule" />
        <circle cx="100" cy="80" r="40" className="ink-soft" />
        <circle cx="100" cy="80" r="55" className="ink-soft" strokeDasharray="2 4" />
        <circle cx="100" cy="80" r="4" fill="#8A8A8E" />
        <circle cx="75" cy="60" r="2" fill="#C8C8C8" />
        <circle cx="125" cy="60" r="2" fill="#C8C8C8" />
        <circle cx="75" cy="100" r="2" fill="#C8C8C8" />
        <circle cx="125" cy="100" r="2" fill="#C8C8C8" />
      </svg>
    ),
  },
];

export default function InfrastructurePage() {
  return (
    <div className="page">
      <PageHeader
        eyebrow="SYSTEM ARCHITECTURE — PUBLIC REFERENCE"
        eyebrowClass="eyebrow-blue"
        title="AUREN Infrastructure"
        docRef="Document AU-SYS-REF-01"
      />
      <div className="system-stack">
        {SYSTEMS.map((s) => (
          <article className="system-row" data-fade key={s.num}>
            <div className="index-block">
              <span className="index-num">{s.num}</span>
            </div>
            <div className="body">
              <h2>{s.title}</h2>
              <p>{s.body}</p>
              <div className="stat-grid">
                {s.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="label">{stat.label}</div>
                    <div className="metric">{stat.metric}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="diagram">{s.diagram}</div>
          </article>
        ))}
      </div>
    </div>
  );
}
