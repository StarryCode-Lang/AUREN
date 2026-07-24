import PageHeader from "@/components/site/page-header";

type Module = {
  code: string;
  title: string;
  body: string;
  stats: { label: string; value: string }[];
  reverse?: boolean;
  art: React.ReactNode;
};

const MODULES: Module[] = [
  {
    code: "ZONE B-07 / MODULE 01",
    title: "Residential",
    body: "Standard residential units designed for long-term habitation. Each unit provides 42m² of pressurized living space with integrated life support and radiation shielding.",
    stats: [
      { label: "Units", value: "2,400" },
      { label: "Avg. Area", value: "42 m²" },
      { label: "Occupancy Rate", value: "94.2%" },
    ],
    art: (
      <svg viewBox="0 0 400 300" className="blueprint">
        <rect x="40" y="60" width="320" height="180" className="ink" />
        <line x1="40" y1="120" x2="360" y2="120" className="ink-soft" />
        <line x1="40" y1="180" x2="360" y2="180" className="ink-soft" />
        <line x1="160" y1="60" x2="160" y2="240" className="ink-soft" />
        <line x1="280" y1="60" x2="280" y2="240" className="ink-soft" />
        <rect x="55" y="75" width="30" height="20" className="ink-rule" />
        <rect x="55" y="135" width="30" height="20" className="ink-rule" />
        <rect x="175" y="75" width="30" height="20" className="ink-rule" />
        <rect x="175" y="135" width="30" height="20" className="ink-rule" />
        <rect x="295" y="75" width="30" height="20" className="ink-rule" />
        <line x1="40" y1="200" x2="360" y2="200" stroke="#1C1C1E" strokeWidth="0.5" strokeDasharray="2 4" />
        <text x="200" y="215" textAnchor="middle">MAIN CORRIDOR</text>
      </svg>
    ),
  },
  {
    code: "AUREN HEALTH / MODULE 02",
    title: "Healthcare",
    body: "Full-spectrum medical facility capable of surgical procedures, diagnostic imaging, and long-term care. Adapted for low-gravity physiological conditions.",
    stats: [
      { label: "Beds", value: "120" },
      { label: "Surgical Suites", value: "4" },
      { label: "Staff", value: "68 Medical Personnel" },
    ],
    reverse: true,
    art: (
      <svg viewBox="0 0 400 300" className="blueprint">
        <circle cx="200" cy="150" r="100" className="ink" />
        <line x1="200" y1="50" x2="200" y2="250" className="ink-soft" />
        <line x1="100" y1="150" x2="300" y2="150" className="ink-soft" />
        <rect x="190" y="120" width="20" height="60" className="ink-rule" />
        <rect x="170" y="140" width="60" height="20" className="ink-rule" />
        <circle cx="145" cy="105" r="12" className="ink-rule" />
        <circle cx="255" cy="105" r="12" className="ink-rule" />
        <circle cx="145" cy="195" r="12" className="ink-rule" />
        <circle cx="255" cy="195" r="12" className="ink-rule" />
      </svg>
    ),
  },
  {
    code: "RESEARCH & LEARNING / MODULE 03",
    title: "Education",
    body: "Integrated education and research facility serving all age groups. Curriculum adapted for interplanetary context with emphasis on applied science and systems thinking.",
    stats: [
      { label: "Students", value: "1,840" },
      { label: "Research Labs", value: "12" },
      { label: "Faculty", value: "94" },
    ],
    art: (
      <svg viewBox="0 0 400 300" className="blueprint">
        <rect x="60" y="80" width="280" height="140" className="ink" />
        <rect x="80" y="100" width="80" height="50" className="ink-rule" />
        <rect x="180" y="100" width="80" height="50" className="ink-rule" />
        <rect x="280" y="100" width="40" height="50" className="ink-rule" />
        <rect x="80" y="170" width="120" height="30" className="ink-rule" />
        <rect x="220" y="170" width="100" height="30" className="ink-rule" />
        <text x="120" y="130" textAnchor="middle">LAB A</text>
        <text x="220" y="130" textAnchor="middle">LAB B</text>
        <text x="140" y="190" textAnchor="middle">LECTURE HALL</text>
        <text x="270" y="190" textAnchor="middle">LIBRARY</text>
      </svg>
    ),
  },
  {
    code: "SCIENCE MODULE / MODULE 04",
    title: "Research",
    body: "Dedicated scientific research complex. Facilities include particle physics lab, materials science, biotechnology, and planetary geology departments.",
    stats: [
      { label: "Active Projects", value: "147" },
      { label: "Researchers", value: "320" },
      { label: "Publications/yr", value: "890" },
    ],
    reverse: true,
    art: (
      <svg viewBox="0 0 400 300" className="blueprint">
        <polygon points="200,60 280,105 280,195 200,240 120,195 120,105" className="ink" />
        <polygon points="200,100 240,122 240,168 200,190 160,168 160,122" className="ink-rule" />
        <line x1="200" y1="60" x2="200" y2="100" className="ink-soft" />
        <line x1="280" y1="105" x2="240" y2="122" className="ink-soft" />
        <line x1="280" y1="195" x2="240" y2="168" className="ink-soft" />
        <line x1="200" y1="240" x2="200" y2="190" className="ink-soft" />
        <line x1="120" y1="195" x2="160" y2="168" className="ink-soft" />
        <line x1="120" y1="105" x2="160" y2="122" className="ink-soft" />
        <circle cx="200" cy="150" r="6" className="ink-solid" fill="none" />
      </svg>
    ),
  },
  {
    code: "AGRICULTURE BAY / MODULE 05",
    title: "Food",
    body: "Closed-loop agricultural system providing 87% of station food requirements. Hydroponic and aeroponic cultivation under controlled LED spectrum lighting.",
    stats: [
      { label: "Growing Area", value: "14,200 m²" },
      { label: "Crop Varieties", value: "240+" },
      { label: "Self-Sufficiency", value: "87%" },
    ],
    art: (
      <svg viewBox="0 0 400 300" className="blueprint">
        <rect x="50" y="80" width="300" height="40" className="ink" />
        <rect x="50" y="130" width="300" height="40" className="ink" />
        <rect x="50" y="180" width="300" height="40" className="ink" />
        {[
          [80, 70, 80], [150, 70, 120], [220, 70, 160], [290, 70, 280],
          [210, 98, 290], [200, 98, 200], [240, 98, 240], [280, 98, 280],
        ].map((g, i) => (
          <line key={i} x1={g[0]} y1={g[1]} x2={g[2]} y2={g[1] + 2} className="ink-rule" />
        ))}
        <text x="200" y="260" textAnchor="middle">HYDROPONIC BAY — SECTION A</text>
      </svg>
    ),
  },
  {
    code: "COMMON AREAS / MODULE 06",
    title: "Culture",
    body: "Community spaces designed for social cohesion and cultural expression. Includes amphitheater, gallery spaces, maker labs, and observation lounge with direct Earth view.",
    stats: [
      { label: "Common Area", value: "8,400 m²" },
      { label: "Amphitheater Cap.", value: "600 seats" },
      { label: "Events/month", value: "45+" },
    ],
    reverse: true,
    art: (
      <svg viewBox="0 0 400 300" className="blueprint">
        <path d="M 100 200 A 120 120 0 0 1 300 200" className="ink" />
        <path d="M 130 200 A 90 90 0 0 1 270 200" className="ink" />
        <path d="M 160 200 A 60 60 0 0 1 240 200" className="ink" />
        <rect x="175" y="210" width="50" height="30" className="ink-rule" />
        <text x="200" y="230" textAnchor="middle">STAGE</text>
        {[[140,160],[160,145],[180,135],[200,130],[220,135],[240,145],[260,160]].map(([cx,cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={2} fill="#C8C8C8" />
        ))}
      </svg>
    ),
  },
  {
    code: "PHYSICAL TRAINING / MODULE 07",
    title: "Recreation",
    body: "Physical conditioning facility with centrifuge ring for simulated gravity training. Essential for maintaining bone density and cardiovascular health in 1/6g environment.",
    stats: [
      { label: "Centrifuge Diameter", value: "120m" },
      { label: "Simulated Gravity", value: "0.5g" },
      { label: "Daily Users", value: "4,200" },
    ],
    art: (
      <svg viewBox="0 0 400 300" className="blueprint">
        <rect x="60" y="70" width="280" height="160" className="ink" />
        <ellipse cx="200" cy="150" rx="110" ry="55" className="ink-rule" />
        <rect x="160" y="125" width="80" height="50" className="ink-soft" />
        <line x1="200" y1="125" x2="200" y2="175" className="ink-soft" />
        <text x="200" y="260" textAnchor="middle">CENTRIFUGE RING — 0.5g SIMULATION</text>
      </svg>
    ),
  },
];

export default function HabitatPage() {
  return (
    <div className="page">
      <PageHeader
        eyebrow="AUREN HABITAT DIVISION / LSB-07"
        title="Lunar Habitat System"
        docRef="Document AU-HB-0001"
      />
      <p className="section-lead" data-fade>
        A complete civil ecosystem, 384,400 km from home.
      </p>
      <div style={{ marginTop: 64 }}>
        {MODULES.map((m) => (
          <section className="screen" data-fade key={m.title} style={{ minHeight: "auto", paddingBlock: 96 }}>
            <div className="hab-module" data-reverse={m.reverse || undefined}>
              <div className="hab-art">{m.art}</div>
              <div className="hab-copy">
                <p className="eyebrow">{m.code}</p>
                <h2>{m.title}</h2>
                <p>{m.body}</p>
                <div className="hab-stats">
                  {m.stats.map((s) => (
                    <div className="hab-stat" key={s.label}>
                      <span className="label">{s.label}</span>
                      <span className="value">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
