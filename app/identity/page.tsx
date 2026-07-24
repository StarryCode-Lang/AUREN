import PageHeader from "@/components/site/page-header";

const TYPES = [
  { num: "01", name: "CITIZEN", body: "Full residential rights. Access to all civil systems. Voting eligibility. Healthcare coverage. Employment priority." },
  { num: "02", name: "VISITOR", body: "Temporary access. 90-day maximum stay. Limited to public zones. Must maintain return transit booking." },
  { num: "03", name: "RESEARCHER", body: "Extended stay. Lab access. Publication rights. Data export clearance. Institutional sponsorship required." },
  { num: "04", name: "CREW", body: "Transit vehicle personnel. Command authority in-transit. Access to restricted docking areas. Rotation schedule." },
  { num: "05", name: "OPERATOR", body: "Infrastructure maintenance access. Emergency override capability. System diagnostic clearance. 24/7 on-call." },
  { num: "06", name: "SYSTEM", body: "Autonomous system identity. Non-human. API access. Audit logging. Rate-limited. Governed by AUREN AI Protocol." },
];

function IdCard() {
  return (
    <div className="id-card" aria-label="Primary identity card">
      <div className="id-top">
        <span className="id-brand">AUREN</span>
        <svg width="24" height="24" viewBox="0 0 24 24" className="id-ring" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      </div>
      <div>
        <div className="id-name">CHEN, YIRAN</div>
        <div className="id-meta">
          <div>
            <div className="id-field">CLEARANCE</div>
            <div className="id-value">LEVEL 3</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="id-field">ID NUMBER</div>
            <div className="id-value">AU-23001001</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stamp({ label, action, date, blue }: { label: string; action: string; date: string; blue?: boolean }) {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="40" cy="40" r="35" fill="none" stroke={blue ? "#1A3A5C" : "#C8C8C8"} strokeWidth="1" />
      <circle cx="40" cy="40" r="28" fill="none" stroke={blue ? "#1A3A5C" : "#C8C8C8"} strokeWidth="0.5" />
      <text x="40" y="35" textAnchor="middle" fontSize="8" fill={blue ? "#1A3A5C" : "#8A8A8E"} fontWeight="500" fontFamily="Inter">{label}</text>
      <text x="40" y="46" textAnchor="middle" fontSize="6" fill={blue ? "#1A3A5C" : "#8A8A8E"} fontFamily="Inter">{action}</text>
      <text x="40" y="56" textAnchor="middle" fontSize="6" fill={blue ? "#1A3A5C" : "#8A8A8E"} fontFamily="Inter">{date}</text>
    </svg>
  );
}

export default function IdentityPage() {
  return (
    <div className="page">
      <PageHeader
        eyebrow="IDENTITY DIVISION / DOCUMENT SYSTEM"
        title="AUREN Identity System"
        docRef="Document No. AU-IDB-0001"
      />

      <section data-fade>
        <p className="eyebrow" style={{ margin: "0 0 32px" }}>AUREN ID / PRIMARY DOCUMENT</p>
        <div className="id-stage">
          <IdCard />
        </div>
      </section>

      <section data-fade>
        <p className="eyebrow" style={{ margin: "0 0 32px" }}>IDENTITY CLASSIFICATION / 6 TYPES</p>
        <div className="id-types">
          {TYPES.map((t) => (
            <article className="type-card" key={t.name}>
              <span className="num">{t.num}</span>
              <h3>{t.name}</h3>
              <p>{t.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section data-fade>
        <p className="eyebrow" style={{ margin: "0 0 32px" }}>AUREN PASSPORT / INTERWORLD DOCUMENT</p>
        <div className="passport">
          <div className="passport-page">
            <div className="pp-brand">AUREN INTERWORLD PASSPORT</div>
            <div className="pp-photo">PHOTO</div>
            <div className="pp-field">
              <div className="pp-label">SURNAME / NAME</div>
              <div className="pp-value">CHEN, YIRAN</div>
            </div>
            <div className="pp-field">
              <div className="pp-label">NATIONALITY</div>
              <div className="pp-value">EARTH — CHN</div>
            </div>
            <div className="pp-field">
              <div className="pp-label">DOCUMENT NO.</div>
              <div className="pp-value">AU-PP-23001001</div>
            </div>
            <div className="pp-field">
              <div className="pp-label">ISSUED</div>
              <div className="pp-value">2033.06.14</div>
            </div>
            <div className="pp-mrz" style={{ marginTop: "auto" }}>P&lt;AUREN&lt;&lt;CHEN&lt;&lt;YIRAN&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</div>
          </div>
          <div className="passport-page">
            <div className="pp-brand">ENTRY STAMPS</div>
            <div style={{ flex: 1, position: "relative" }}>
              <div style={{ position: "absolute", top: 16, left: 16 }}><Stamp label="ERT" action="DEPARTED" date="2034.03.15" /></div>
              <div style={{ position: "absolute", top: 80, right: 32 }}><Stamp label="LSB" action="ARRIVED" date="2034.03.18" blue /></div>
              <div style={{ position: "absolute", bottom: 48, left: 48 }}><Stamp label="L1" action="TRANSIT" date="" /></div>
            </div>
          </div>
        </div>
      </section>

      <section data-fade>
        <p className="eyebrow" style={{ margin: "0 0 32px" }}>BOARDING PASS / TRANSIT DOCUMENT</p>
        <div className="boarding">
          <div className="boarding-card">
            <div className="boarding-main">
              <div className="bp-brand">AUREN TRANSIT</div>
              <div className="bp-leg">
                <div>
                  <div className="bp-code">ERT</div>
                  <div className="bp-sub">Earth Gateway</div>
                </div>
                <div className="tq-arrow" aria-hidden="true">
                  <span className="line" />
                  <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 6h8M7 3l3 3-3 3" stroke="#8A8A8E" strokeWidth="0.5" fill="none" /></svg>
                  <span className="line" />
                </div>
                <div style={{ textAlign: "right" }}>
                  <div className="bp-code">LSB</div>
                  <div className="bp-sub">Lunar Station</div>
                </div>
              </div>
              <div className="bp-grid">
                <div className="bp-field"><div className="label">PASSENGER</div><div className="value">CHEN, YIRAN</div></div>
                <div className="bp-field"><div className="label">FLIGHT</div><div className="value">AU-7701</div></div>
                <div className="bp-field"><div className="label">DATE</div><div className="value">2034.03.15</div></div>
                <div className="bp-field"><div className="label">SEAT</div><div className="value">10A</div></div>
                <div className="bp-field"><div className="label">BOARDING</div><div className="value">07:30</div></div>
                <div className="bp-field"><div className="label">GATE</div><div className="value">10</div></div>
              </div>
            </div>
            <div className="boarding-stub">
              <div className="bp-stub-title">AUREN</div>
              <div className="bp-stub-seat">10A</div>
              <div className="bp-stub-sub">ERT → LSB</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
