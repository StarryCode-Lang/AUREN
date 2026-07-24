import PageHeader from "@/components/site/page-header";

type SpecRow = { label: string; value: string; ok?: boolean };

type NetNode = {
  code: string;
  title: string;
  body: string;
  metric: string;
  metricUnit: string;
  spec: SpecRow[];
  future?: boolean;
};

const NODES: NetNode[] = [
  {
    code: "NODE ERT-01",
    title: "Earth Gateway Terminal",
    body: "Primary departure point for all trans-lunar transit. Located at equatorial launch corridor, optimized for orbital injection efficiency.",
    metric: "0.00",
    metricUnit: "AU",
    spec: [
      { label: "Latitude", value: "0.7°S" },
      { label: "Launch Pads", value: "12 Active" },
      { label: "Daily Capacity", value: "2,400 PAX" },
      { label: "Fuel Type", value: "LH2/LOX" },
      { label: "Status", value: "NOMINAL", ok: true },
    ],
  },
  {
    code: "CORRIDOR TC-01",
    title: "Transit Corridor",
    body: "Designated transit path between Earth orbit and cislunar space. Monitored continuously by AUREN navigation satellites.",
    metric: "72",
    metricUnit: "hrs",
    spec: [
      { label: "Length", value: "384,400 km" },
      { label: "Nav Beacons", value: "24 Active" },
      { label: "Max Velocity", value: "11.2 km/s" },
      { label: "Monitoring", value: "Continuous" },
      { label: "Status", value: "NOMINAL", ok: true },
    ],
  },
  {
    code: "STATION L1P-03",
    title: "Orbital Station L1",
    body: "Earth-Moon Lagrange Point 1 waystation. Serves as refueling depot, crew transfer hub, and emergency shelter for transit passengers.",
    metric: "1.5M",
    metricUnit: "km",
    spec: [
      { label: "Orbital Position", value: "EML-1" },
      { label: "Docking Ports", value: "8" },
      { label: "Crew Capacity", value: "240" },
      { label: "Fuel Reserve", value: "48,000 kg" },
      { label: "Status", value: "NOMINAL", ok: true },
    ],
  },
  {
    code: "ORBIT LLO-02",
    title: "Lunar Orbit",
    body: "Low lunar orbit insertion point. Vehicles decelerate to orbital velocity before descent trajectory to surface stations.",
    metric: "100",
    metricUnit: "km alt",
    spec: [
      { label: "Altitude", value: "100 km" },
      { label: "Orbital Period", value: "118 min" },
      { label: "Relay Sats", value: "6" },
      { label: "Inclination", value: "90°" },
      { label: "Status", value: "NOMINAL", ok: true },
    ],
  },
  {
    code: "STATION LSB-07",
    title: "Lunar Station Bravo",
    body: "Primary lunar surface settlement. Houses 12,000 residents across 47 habitat modules. Full civil infrastructure operational.",
    metric: "12,000",
    metricUnit: "pop",
    spec: [
      { label: "Location", value: "Shackleton Rim" },
      { label: "Modules", value: "47" },
      { label: "Landing Pads", value: "6" },
      { label: "Power Output", value: "840 MW" },
      { label: "O₂ Production", value: "2,400 kg/day" },
      { label: "Status", value: "NOMINAL", ok: true },
    ],
  },
  {
    code: "PLANNED — 2034",
    title: "Settlement Expansion",
    body: "Next-phase development. Extended habitat ring, agricultural expansion, and Mars transit preparation facility.",
    metric: "2034",
    metricUnit: "",
    future: true,
    spec: [
      { label: "Target Pop.", value: "50,000" },
      { label: "Modules", value: "200+" },
      { label: "Mars Prep", value: "Phase 1" },
      { label: "Status", value: "PLANNING" },
    ],
  },
];

export default function NetworkPage() {
  return (
    <div className="page">
      <PageHeader
        eyebrow="AUREN CIVIL NETWORK / TOPOLOGY MAP"
        title="Network Architecture"
      />
      <div className="net-timeline">
        {NODES.map((node) => (
          <article
            className={`net-node${node.future ? " is-future" : ""}`}
            data-fade
            key={node.code}
          >
            <span className="net-dot" aria-hidden="true" />
            <div className="net-body">
              <p className="eyebrow">{node.code}</p>
              <h2 className="net-title">{node.title}</h2>
              <p className="net-body">{node.body}</p>
            </div>
            <div className="net-metric-field">
              <div className="metric-xl">
                {node.metric}
                {node.metricUnit ? (
                  <span className="unit">{node.metricUnit}</span>
                ) : null}
              </div>
            </div>
            <div className="panel net-spec">
              <p className="eyebrow">TECHNICAL SPECIFICATIONS</p>
              <dl className="spec-rows" style={{ marginTop: 16 }}>
                {node.spec.map((row) => (
                  <div className="spec-row" key={row.label}>
                    <span className="label">{row.label}</span>
                    <span className={`value${row.ok ? " ok" : ""}`}>
                      {row.value}
                    </span>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
