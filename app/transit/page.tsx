import PageHeader from "@/components/site/page-header";

type Vehicle = {
  kind: string;
  name: string;
  rows: { label: string; value: string }[];
  extended: { label: string; value: string }[];
};

type Schedule = {
  id: string;
  dep: string;
  arr: string;
  dur: string;
  status: string;
  ok?: boolean;
  cls: string;
};

const VEHICLES: Vehicle[] = [
  {
    kind: "CARGO",
    name: "Long March X",
    rows: [
      { label: "Payload", value: "140,000 kg" },
      { label: "Transit Time", value: "120h" },
      { label: "Propulsion", value: "LH2/LOX" },
    ],
    extended: [
      { label: "Length", value: "92m" },
      { label: "Diameter", value: "10m" },
      { label: "Reusability", value: "Full Stage 1" },
      { label: "First Flight", value: "2029" },
    ],
  },
  {
    kind: "PASSENGER",
    name: "Transit Class A",
    rows: [
      { label: "Capacity", value: "84 PAX" },
      { label: "Transit Time", value: "68h" },
      { label: "Comfort Level", value: "Grade A" },
    ],
    extended: [
      { label: "Cabin Pressure", value: "101.3 kPa" },
      { label: "Radiation Shield", value: "Class 4" },
      { label: "Artificial Gravity", value: "0.3g (rotation)" },
      { label: "Life Support", value: "Closed Loop" },
    ],
  },
  {
    kind: "RESEARCH",
    name: "Research Vessel",
    rows: [
      { label: "Crew", value: "12" },
      { label: "Mission Duration", value: "180 days" },
      { label: "Lab Modules", value: "4" },
    ],
    extended: [
      { label: "Power", value: "Nuclear Thermal" },
      { label: "Delta-V Budget", value: "8.2 km/s" },
      { label: "Comm Range", value: "2 AU" },
      { label: "First Deploy", value: "2032" },
    ],
  },
];

const SCHEDULE: Schedule[] = [
  { id: "AU-7701", dep: "Mar 15, 08:00", arr: "Mar 18, 04:30", dur: "68h 30m", status: "ON TIME", ok: true, cls: "PASSENGER" },
  { id: "AU-7702", dep: "Mar 16, 14:00", arr: "Mar 19, 10:15", dur: "68h 15m", status: "ON TIME", ok: true, cls: "PASSENGER" },
  { id: "AU-C019", dep: "Mar 17, 02:00", arr: "Mar 22, 06:00", dur: "124h 00m", status: "ON TIME", ok: true, cls: "CARGO" },
  { id: "AU-7703", dep: "Mar 18, 08:00", arr: "Mar 21, 04:45", dur: "68h 45m", status: "BOARDING", cls: "PASSENGER" },
  { id: "AU-R004", dep: "Mar 20, 22:00", arr: "Mar 24, 18:00", dur: "92h 00m", status: "SCHEDULED", cls: "RESEARCH" },
];

function RouteMap() {
  return (
    <figure className="route-map" aria-label="Transit routes ERT to LSB">
      <svg viewBox="0 0 900 240" role="img" aria-hidden="true">
        <path d="M60 60 H210 L500 60 L700 60 H840" fill="none" stroke="#1C1C1E" strokeWidth="1" />
        <path d="M60 130 H200 L400 130 L600 130 H840" fill="none" stroke="#8A8A8E" strokeWidth="1" />
        <path d="M60 200 H300 L600 200 H840" fill="none" stroke="#C8C8C8" strokeWidth="1" />

        {[60, 210, 500, 700, 840].map((x) => (
          <circle key={`d${x}`} cx={x} cy={60} r={4} fill="none" stroke="#1C1C1E" strokeWidth="1" />
        ))}
        {[60, 200, 400, 600, 840].map((x) => (
          <circle key={`v${x}`} cx={x} cy={130} r={4} fill="none" stroke="#8A8A8E" strokeWidth="1" />
        ))}
        {[60, 300, 600, 840].map((x) => (
          <circle key={`c${x}`} cx={x} cy={200} r={4} fill="none" stroke="#C8C8C8" strokeWidth="1" />
        ))}

        <text x={60} y={40} className="node-label" textAnchor="start">ERT</text>
        <text x={210} y={40} className="node-label" textAnchor="start">LEO</text>
        <text x={500} y={40} className="node-label" textAnchor="start">LLO</text>
        <text x={700} y={40} className="node-label" textAnchor="start">DESCENT</text>
        <text x={840} y={40} className="node-label" textAnchor="start">LSB</text>
        <text x={400} y={115} className="node-label" textAnchor="start">L1 STATION</text>
        <text x={300} y={185} className="node-label" textAnchor="start" fill="#C8C8C8">CARGO HOLD</text>
      </svg>
      <div className="route-legend">
        <span className="key"><span className="swatch-lg" style={{ background: "#1C1C1E" }} />DIRECT — 68h</span>
        <span className="key"><span className="swatch-lg" style={{ background: "#8A8A8E" }} />VIA L1 — 76h</span>
        <span className="key"><span className="swatch-lg" style={{ background: "#C8C8C8" }} />CARGO — 120h</span>
      </div>
    </figure>
  );
}

export default function TransitPage() {
  return (
    <div className="page">
      <PageHeader
        eyebrow="TRANSIT DIVISION / SCHEDULED SERVICE"
        title="AUREN Transit"
        docRef="Document AU-TR-0001"
      />

      <section data-fade>
        <p className="eyebrow" style={{ marginBottom: 24 }}>TRANSIT BOOKING / ACTIVE ROUTE</p>
        <div className="transit-query">
          <div className="tq-legs">
            <div className="tq-leg">
              <p className="eyebrow">ORIGIN</p>
              <div className="tq-code">ERT</div>
              <div className="tq-sub">Earth Gateway Terminal</div>
            </div>
            <div className="tq-arrow" aria-hidden="true">
              <span className="line" />
              <svg width="16" height="16" viewBox="0 0 16 16">
                <path d="M2 8h12M10 4l4 4-4 4" stroke="#1C1C1E" strokeWidth="1" fill="none" />
              </svg>
              <span className="line" />
            </div>
            <div className="tq-leg right">
              <p className="eyebrow">DESTINATION</p>
              <div className="tq-code">LSB</div>
              <div className="tq-sub">Lunar Station Bravo</div>
            </div>
          </div>
          <div className="tq-meta">
            <div className="tq-field">
              <span className="label">DEPARTURE</span>
              <span className="value">2034.03.15 — 08:00 UTC</span>
            </div>
            <div className="tq-field">
              <span className="label">ARRIVAL</span>
              <span className="value">2034.03.18 — 04:30 UTC</span>
            </div>
            <div className="tq-field">
              <span className="label">DURATION</span>
              <span className="value">68h 30m</span>
            </div>
          </div>
        </div>
      </section>

      <section data-fade>
        <p className="eyebrow" style={{ marginBottom: 24 }}>ROUTE TOPOLOGY / 3 CORRIDORS</p>
        <RouteMap />
      </section>

      <section data-fade>
        <p className="eyebrow" style={{ marginBottom: 24 }}>VEHICLE FLEET / 3 CLASSES</p>
        <div className="fleet">
          {VEHICLES.map((v) => (
            <details className="vehicle-card" key={v.name}>
              <summary>
                <span className="vc-kind">{v.kind}</span>
                <h3>{v.name}</h3>
                <div className="spec-rows">
                  {v.rows.map((r) => (
                    <div className="spec-row" key={r.label}>
                      <span className="label">{r.label}</span>
                      <span className="value">{r.value}</span>
                    </div>
                  ))}
                </div>
                <div className="expand-label" aria-hidden="true" />
              </summary>
              <div className="fleet-acc">
                <div className="fleet-acc-inner">
                  <div className="spec-rows">
                    {v.extended.map((r) => (
                      <div className="spec-row" key={r.label}>
                        <span className="label">{r.label}</span>
                        <span className="value">{r.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section data-fade>
        <p className="eyebrow" style={{ marginBottom: 24 }}>CABIN CLASS / SELECT</p>
        <div className="cabin-table">
          {[
            { name: "Standard", desc: "Shared cabin, 4 berths, essential amenities", price: "12,400" },
            { name: "Premium", desc: "Private cabin, viewport, enhanced life support", price: "45,800" },
            { name: "Private", desc: "Full suite, panoramic viewport, dedicated attendant, priority boarding", price: "128,000" },
          ].map((c) => (
            <div className="cabin-row" key={c.name}>
              <div>
                <div className="cabin-name">{c.name}</div>
                <div className="cabin-desc">{c.desc}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
                <div className="cabin-price">
                  {c.price}<span className="unit">AUR</span>
                </div>
                <button type="button" className="btn">SELECT →</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section data-fade>
        <p className="eyebrow" style={{ marginBottom: 24 }}>FLIGHT SCHEDULE / MARCH 2034</p>
        <div className="schedule">
          <div className="schedule-row head">
            <span>FLIGHT ID</span><span>DEPARTURE</span><span>ARRIVAL</span>
            <span>DURATION</span><span>STATUS</span><span>CLASS</span>
          </div>
          {SCHEDULE.map((s) => (
            <div className="schedule-row" key={s.id}>
              <span className="flt">{s.id}</span>
              <span className="neutral">{s.dep}</span>
              <span className="neutral">{s.arr}</span>
              <span className="neutral">{s.dur}</span>
              <span className={s.ok ? "ok" : "neutral"}>{s.status}</span>
              <span className="neutral">{s.cls}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
