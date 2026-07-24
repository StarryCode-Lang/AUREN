import Image from "next/image";

const pillars = [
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
] as const;

const assetFeatures = [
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
] as const;

function NetworkMap() {
  const nodes = [
    ["ERT", 70, 88],
    ["LEO", 210, 88],
    ["L1", 350, 136],
    ["LSB", 520, 88],
    ["MRS", 690, 88],
  ] as const;

  return (
    <figure className="network-map" aria-label="AUREN cislunar route system">
      <svg viewBox="0 0 760 220" role="img" aria-hidden="true">
        <path d="M70 88 H210 L350 136 L520 88 H690" className="route route-primary" />
        <path d="M210 88 C300 52 430 52 520 88" className="route route-secondary" />
        <path d="M520 88 C575 121 626 121 690 88" className="route route-future" />
        {nodes.map(([label, x, y]) => (
          <g key={label}>
            <circle cx={x} cy={y} r="6" className="node-dot" />
            <text x={x} y={y - 22} textAnchor="middle" className="node-label">
              {label}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="map-legend">
        <span>Earth Gateway</span>
        <span>Transit Corridor</span>
        <span>Lunar Station Bravo</span>
      </figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <section className="screen home-hero" aria-label="AUREN">
        <span className="eyebrow-top">ORBIT PATH — EARTH TO LUNAR STATION / 384,400 KM</span>
        <div className="home-orbit" aria-hidden="true">
          <svg viewBox="0 0 400 400">
            <circle cx="200" cy="200" r="168" />
            <circle cx="200" cy="200" r="132" />
          </svg>
        </div>
        <div className="home-hero-inner">
          <span className="home-brand">AUREN</span>
          <h1 className="home-headline">Movement without boundaries.</h1>
        </div>
        <span className="scroll-cue" aria-hidden="true">
          ↓ SCROLL
        </span>
      </section>

      <section className="screen home-mission" data-fade aria-label="Mission">
        <p>Universal Infrastructure for Human Interworld Mobility</p>
        <svg className="vline" width="1" height="120" viewBox="0 0 1 120" aria-hidden="true">
          <line x1="0.5" y1="0" x2="0.5" y2="120" stroke="#C8C8C8" strokeWidth="1" />
        </svg>
      </section>

      <section className="home-systems" id="system" aria-label="Three systems">
        <header className="home-systems-head" data-fade>
          <p className="eyebrow">NETWORK / REV.04</p>
          <h2 className="section-title">One brand, three initial systems.</h2>
        </header>
        <div className="pillar-set" data-fade>
          {pillars.map((pillar) => (
            <article className="pillar" key={pillar.name}>
              <span className="num">{pillar.code}</span>
              <div>
                <h3>{pillar.name}</h3>
                <p className="body">{pillar.body}</p>
              </div>
              <strong className="metric">{pillar.metric}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="home-map" id="map" aria-label="Cislunar mobility model">
        <div className="home-map-head" data-fade>
          <p className="eyebrow">CISLUNAR MOBILITY MODEL</p>
          <span>384,400 km reference corridor</span>
        </div>
        <div data-fade>
          <NetworkMap />
        </div>
      </section>

      <section className="home-artifacts" id="artifacts" aria-label="Visual artifacts">
        <header className="home-artifacts-head" data-fade>
          <p className="eyebrow">VISUAL ARTIFACTS</p>
          <h2 className="section-title">Physical proof for a digital brand.</h2>
        </header>
        <div className="artifact-grid" data-fade>
          {assetFeatures.map((feature) => (
            <article className="artifact" key={feature.title}>
              <div className="artifact-media">
                <Image src={feature.image} alt={feature.title} width={720} height={610} />
              </div>
              <div className="artifact-copy">
                <p className="label">{feature.label}</p>
                <h3>{feature.title}</h3>
                <span>{feature.body}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-pass" id="pass" aria-label="Passage interface">
        <div data-fade>
          <Image
            src="/assets/boarding-pass.png"
            alt="AUREN-inspired lunar boarding pass design"
            width={1774}
            height={887}
          />
        </div>
        <div data-fade>
          <p className="eyebrow">PASSAGE INTERFACE</p>
          <h2>Ticket, credential, dashboard: one interaction language.</h2>
          <p>
            The design system treats every surface as a precise document: labeled fields,
            restrained hierarchy, thin dividers, stable grids, and almost no ornament.
          </p>
        </div>
      </section>

      <section className="home-foundation" id="foundation" aria-label="Foundation tokens">
        <header className="home-foundation-head" data-fade>
          <p className="eyebrow">FOUNDATION TOKENS</p>
          <h2 className="section-title">Rules for the next iteration.</h2>
        </header>
        <div className="token-grid" data-fade>
          <div>
            <span className="swatch" style={{ background: "#F7F5F2" }} />
            <strong>#F7F5F2</strong>
            <p>Moon White</p>
          </div>
          <div>
            <span className="swatch" style={{ background: "#1C1C1E" }} />
            <strong>#1C1C1E</strong>
            <p>Graphite</p>
          </div>
          <div>
            <span className="swatch" style={{ background: "#C8C8C8" }} />
            <strong>#C8C8C8</strong>
            <p>Titanium</p>
          </div>
          <div>
            <span className="swatch" style={{ background: "#1A3A5C" }} />
            <strong>#1A3A5C</strong>
            <p>Orbit Blue</p>
          </div>
        </div>
        <div className="rules" data-fade>
          <p>8pt spacing grid. 1px technical lines. Radius under 8px except physical media.</p>
          <p>Typography stays quiet: light weight, wide tracking for labels, strong whitespace.</p>
          <p>No national symbols, no military tone, no neon science fiction, no decorative glow.</p>
        </div>
      </section>
    </>
  );
}
