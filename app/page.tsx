import Image from "next/image";

type Pillar = {
  code: string;
  name: string;
  body: string;
  metric: string;
};

type AssetFeature = {
  title: string;
  label: string;
  image: string;
  body: string;
};

const pillars: Pillar[] = [
  {
    code: "01",
    name: "Transit",
    body: "Scheduled cross-body movement between Earth, orbit, and lunar nodes.",
    metric: "ERT - LSB / 68h",
  },
  {
    code: "02",
    name: "Habitat",
    body: "Calm residential systems for long-duration civil life beyond Earth.",
    metric: "UNIT B-07 / 42 sqm",
  },
  {
    code: "03",
    name: "Identity",
    body: "A neutral credential layer for passage, access, health, and settlement.",
    metric: "AU-IDB / SERIES 01",
  },
];

const assetFeatures: AssetFeature[] = [
  {
    title: "Transit Vessel",
    label: "AUREN TRANSIT / SCHEDULED SERVICE",
    image: "/assets/transit-vessel.png",
    body: "A quiet passenger spacecraft language: white surface, graphite seams, and a single blue route marker.",
  },
  {
    title: "Habitat Suite",
    label: "AUREN HABITAT / UNIT B-07",
    image: "/assets/habitat-suite.png",
    body: "Interior expression favors restraint, clean light, compact living, and visible system confidence.",
  },
  {
    title: "Identity System",
    label: "AUREN PASSAGE / DOCUMENT LAYER",
    image: "/assets/identity-passport.png",
    body: "Paper, stamps, cards, and passes form a tangible trust system for interworld movement.",
  },
];

function OrbitMark() {
  return (
    <svg className="orbit-mark" viewBox="0 0 220 220" aria-hidden="true">
      <circle cx="110" cy="110" r="72" />
      <ellipse cx="110" cy="110" rx="98" ry="26" />
      <circle cx="156" cy="91" r="4" />
    </svg>
  );
}

function NetworkMap() {
  const nodes = [
    ["ERT", 70, 88],
    ["LEO", 210, 88],
    ["L1", 350, 136],
    ["LSB", 520, 88],
    ["MRS", 690, 88],
  ] as const;

  return (
    <div className="network-map" aria-label="AUREN route system diagram">
      <svg viewBox="0 0 760 220" role="img">
        <path d="M70 88 H210 L350 136 L520 88 H690" className="route route-primary" />
        <path d="M210 88 C300 52 430 52 520 88" className="route route-secondary" />
        <path d="M520 88 C575 121 626 121 690 88" className="route route-future" />
        {nodes.map(([label, x, y]) => (
          <g key={label}>
            <circle cx={x} cy={y} r="6" />
            <text x={x} y={y - 22} textAnchor="middle">
              {label}
            </text>
          </g>
        ))}
      </svg>
      <div className="map-legend">
        <span>Earth Gateway</span>
        <span>Transit Corridor</span>
        <span>Lunar Station Bravo</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="AUREN home">
          AUREN
        </a>
        <nav aria-label="Primary navigation">
          <a href="#system">System</a>
          <a href="#artifacts">Artifacts</a>
          <a href="#foundation">Foundation</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-grid">
          <div className="hero-copy">
            <p className="system-line">AUREN CIVIL INFRASTRUCTURE / FOUNDATION DEMO</p>
            <h1>Movement without boundaries.</h1>
            <p className="hero-body">
              A personal brand foundation for global human space exploration, built around
              neutral infrastructure, precise mobility systems, and high-trust digital products.
            </p>
            <div className="hero-actions">
              <a className="button-link button-link-primary" href="#system">
                Explore System
              </a>
              <a className="button-link button-link-outline" href="#foundation">
                Design Rules
              </a>
            </div>
          </div>
          <div className="hero-visual" aria-label="AUREN brand orbit visual">
            <OrbitMark />
            <Image src="/assets/brand-book.png" alt="AUREN brand book cover" width={430} height={576} priority />
          </div>
        </section>

        <section className="statement">
          <p>Not a campaign. Not a fantasy. A calm operating system for the next human frontier.</p>
        </section>

        <section className="section-grid system-section" id="system">
          <div>
            <p className="system-line">NETWORK / REV.01</p>
            <h2>One brand, three initial systems.</h2>
          </div>
          <div className="pillar-stack">
            {pillars.map((pillar) => (
              <article className="pillar" key={pillar.name}>
                <div>
                  <span>{pillar.code}</span>
                  <h3>{pillar.name}</h3>
                </div>
                <p>{pillar.body}</p>
                <strong>{pillar.metric}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="map-section">
          <div className="map-header">
            <p className="system-line">CISLUNAR MOBILITY MODEL</p>
            <span>384,400 km reference corridor</span>
          </div>
          <NetworkMap />
        </section>

        <section className="artifact-section" id="artifacts">
          <div className="section-heading">
            <p className="system-line">VISUAL ARTIFACTS</p>
            <h2>Physical proof for a digital brand.</h2>
          </div>
          <div className="artifact-grid">
            {assetFeatures.map((feature) => (
              <article className="artifact" key={feature.title}>
                <Image src={feature.image} alt={feature.title} width={720} height={610} />
                <div className="artifact-copy">
                  <p>{feature.label}</p>
                  <h3>{feature.title}</h3>
                  <span>{feature.body}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="pass-section">
          <Image
            src="/assets/boarding-pass.png"
            alt="AUREN-inspired lunar boarding pass design"
            width={1774}
            height={887}
          />
          <div>
            <p className="system-line">PASSAGE INTERFACE</p>
            <h2>Ticket, credential, dashboard: one interaction language.</h2>
            <p>
              The early design system should treat every surface as a precise document: labeled
              fields, restrained hierarchy, thin dividers, stable grids, and almost no ornament.
            </p>
          </div>
        </section>

        <section className="foundation" id="foundation">
          <div className="section-heading">
            <p className="system-line">FOUNDATION TOKENS</p>
            <h2>Rules for the next iteration.</h2>
          </div>
          <div className="token-grid">
            <div>
              <span className="swatch moon" />
              <strong>#F7F5F2</strong>
              <p>Moon White</p>
            </div>
            <div>
              <span className="swatch graphite" />
              <strong>#1C1C1E</strong>
              <p>Graphite</p>
            </div>
            <div>
              <span className="swatch titanium" />
              <strong>#C8C8C8</strong>
              <p>Titanium</p>
            </div>
            <div>
              <span className="swatch orbit-blue" />
              <strong>#1A3A5C</strong>
              <p>Orbit Blue</p>
            </div>
          </div>
          <div className="rules">
            <p>8pt spacing grid. 1px technical lines. Radius under 8px except physical media.</p>
            <p>Typography stays quiet: light weight, wide tracking for labels, strong whitespace.</p>
            <p>No national symbols, no military tone, no neon science fiction, no decorative glow.</p>
          </div>
        </section>
      </main>
    </>
  );
}
