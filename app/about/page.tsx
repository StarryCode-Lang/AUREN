import PageHeader from "@/components/site/page-header";

const FACTS = [
  { label: "Founded", value: "2031, as civil infrastructure for off-world mobility." },
  { label: "Governance", value: "Neutral. No nation, no allegiance, no shareholder dividend mandate." },
  { label: "Status", value: "Operational across Earth Gateway, cislunar corridor, and Lunar Station Bravo." },
  { label: "Scope", value: "Transit, habitat, identity, logistics, and infrastructure — one shared standard." },
];

const STATS = [
  { label: "Reference Corridor", metric: "384,400 km" },
  { label: "Residents on LSB", metric: "12,000" },
  { label: "Departures / day", metric: "2,400" },
  { label: "Network Uptime", metric: "99.999%" },
];

export default function AboutPage() {
  return (
    <div className="page">
      <PageHeader
        eyebrow="AUREN / WHAT WE ARE"
        eyebrowClass="eyebrow-blue"
        title="A neutral infrastructure carrier."
      />

      <section data-fade>
        <p className="section-title" style={{ maxWidth: 920 }}>
          Not a company. Not a mission. Infrastructure.
        </p>
        <p className="section-lead" style={{ marginTop: 24 }}>
          AUREN was founded to operate the boring parts of living beyond Earth: scheduled movement, stable shelter, recognized identity, dependable supply. We do not inspire. We do not celebrate. We keep services running so the people above us can do the work that matters.
        </p>
      </section>

      <section data-fade>
        <div className="about-grid">
          {FACTS.map((f) => (
            <div className="about-field" key={f.label}>
              <div className="label">{f.label}</div>
              <div className="value">{f.value}</div>
            </div>
          ))}
        </div>
        <div className="about-stats">
          {STATS.map((s) => (
            <div className="about-stat" key={s.label}>
              <div className="label">{s.label}</div>
              <div className="metric">{s.metric}</div>
            </div>
          ))}
        </div>
      </section>

      <section data-fade style={{ marginTop: 96, borderTop: "1px solid var(--hairline)", paddingTop: 64 }}>
        <p className="eyebrow" style={{ marginBottom: 24 }}>POSTURE</p>
        <p className="section-title" style={{ fontSize: "clamp(28px, 3.4vw, 48px)", maxWidth: 880 }}>
          Movement without boundaries.
        </p>
        <p className="section-lead" style={{ marginTop: 16 }}>
          Available to all, regardless of origin. The system works the same for everyone, runs before you need it and after, and is designed to outlast this generation.
        </p>
      </section>
    </div>
  );
}
