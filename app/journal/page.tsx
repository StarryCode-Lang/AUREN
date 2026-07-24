import PageHeader from "@/components/site/page-header";

const ENTRIES = [
  {
    date: "2034.03.18",
    tag: "TRANSIT",
    title: "Flight AU-7701 arrives at Lunar Station Bravo",
    body: "68h 30m ERT-LSB passage completed on schedule. 84 passengers cleared through AUREN Identity, no recordable anomalies across life support, navigation, or communications.",
  },
  {
    date: "2034.02.27",
    tag: "NETWORK",
    title: "Corridor TC-01 beacon refresh complete",
    body: "All 24 navigation beacons along the Earth-Moon transit corridor have been replaced with Generation-3 units. Positioning accuracy improved to ±0.3 m across the full 384,400 km path.",
  },
  {
    date: "2034.01.12",
    tag: "HABITAT",
    title: "Zone B-07 occupancy reaches 94.2%",
    body: "2,260 of 2,400 residential units now allocated. Waitlist for the next module activation opened; intake pacing remains governed by medical clearance and employment priority.",
  },
  {
    date: "2033.11.03",
    tag: "INFRASTRUCTURE",
    title: "Computing core uptime — 99.999% over 18 months",
    body: "The hardened underground compute core has now run 530 days without a service-level incident. Distributed edge nodes continue averaging 99.94% per module.",
  },
  {
    date: "2033.08.21",
    tag: "IDENTITY",
    title: "AUREN ID — Series 02 issuance began",
    body: "Clearance Levels 1 and 2 credential sets entered standard issuance. Series 01 documents remain valid; renewal cadence aligned with the 10-year validity window set at founding.",
  },
];

export default function JournalPage() {
  return (
    <div className="page">
      <PageHeader
        eyebrow="AUREN JOURNAL / OPERATIONAL RECORD"
        title="Journal"
        docRef="Document AU-JR-0001"
      />
      <p className="section-lead" data-fade>
        Status notes from across the AUREN network. No announcements, no campaigns — only what happened, when it happened, and what it changed.
      </p>
      <div className="journal-list" style={{ marginTop: 64 }}>
        {ENTRIES.map((e) => (
          <article className="journal-item" data-fade key={`${e.date}-${e.tag}`}>
            <span className="date">{e.date}</span>
            <div>
              <h3>{e.title}</h3>
              <p>{e.body}</p>
            </div>
            <span className="tag">{e.tag}</span>
          </article>
        ))}
      </div>
    </div>
  );
}
