"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import { SITE_ROUTES } from "@/lib/site-map";
import LegacyRedirect from "@/components/layout/legacy-redirect";
import PageHeader from "@/components/sections/page-header";
import Accordion from "@/components/sections/accordion";
import ConceptBadge from "@/components/sections/concept-badge";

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

function RouteMap({ lang }: { lang: "en" | "zh" }) {
  return (
    <figure className="route-map" aria-label={`${t(lang, "transit.route.ert")} ${t(lang, "transit.route.lsb")}`}>
      <svg viewBox="0 0 900 240" role="img" aria-hidden="true">
        {[
          { y: 60, color: "var(--graphite)", segs: [[60, 210], [210, 500], [500, 700], [700, 840]] },
          { y: 130, color: "var(--system-gray)", segs: [[60, 200], [200, 400], [400, 600], [600, 840]] },
          { y: 200, color: "var(--titanium)", segs: [[60, 300], [300, 600], [600, 840]] },
        ].flatMap((r) =>
          r.segs.map(([a, b], i) => (
            <line
              key={`${r.y}-${i}`}
              x1={a}
              y1={r.y}
              x2={b}
              y2={r.y}
              stroke={r.color}
              strokeWidth={1}
              data-line
              strokeDasharray={b - a}
              strokeDashoffset={b - a}
            />
          )),
        )}

        {[60, 210, 500, 700, 840].map((x) => (
          <circle key={`d${x}`} cx={x} cy={60} r={4} fill="none" stroke="var(--graphite)" strokeWidth="1" />
        ))}
        {[60, 200, 400, 600, 840].map((x) => (
          <circle key={`v${x}`} cx={x} cy={130} r={4} fill="none" stroke="var(--system-gray)" strokeWidth="1" />
        ))}
        {[60, 300, 600, 840].map((x) => (
          <circle key={`c${x}`} cx={x} cy={200} r={4} fill="none" stroke="var(--titanium)" strokeWidth="1" />
        ))}

        <text x={60} y={40} className="node-label" textAnchor="start">{t(lang, "transit.route.ert")}</text>
        <text x={210} y={40} className="node-label" textAnchor="start">{t(lang, "transit.route.leo")}</text>
        <text x={500} y={40} className="node-label" textAnchor="start">{t(lang, "transit.route.llo")}</text>
        <text x={700} y={40} className="node-label" textAnchor="start">{t(lang, "transit.route.descent")}</text>
        <text x={840} y={40} className="node-label" textAnchor="start">{t(lang, "transit.route.lsb")}</text>
        <text x={400} y={115} className="node-label" textAnchor="start">{t(lang, "transit.route.l1")}</text>
        <text x={300} y={185} className="node-label" textAnchor="start" fill="var(--titanium)">{t(lang, "transit.route.cargoHold")}</text>
      </svg>
      <div className="route-legend">
        <span className="key"><span className="swatch-lg" style={{ background: "var(--graphite)" }} />{t(lang, "transit.route.direct")} — 68h</span>
        <span className="key"><span className="swatch-lg" style={{ background: "var(--system-gray)" }} />{t(lang, "transit.route.viaL1")} — 76h</span>
        <span className="key"><span className="swatch-lg" style={{ background: "var(--titanium)" }} />{t(lang, "transit.cargo")} — 120h</span>
      </div>
    </figure>
  );
}

export default function TransitPage() {
  const pathname = usePathname();
  const { lang } = useLang();

  if (pathname === "/transit") return <LegacyRedirect href={SITE_ROUTES.transit} />;

  const VEHICLES: Vehicle[] = [
    {
      kind: t(lang, "transit.cargo"),
      name: "Long March X",
      rows: [
        { label: t(lang, "transit.spec.payload"), value: "140,000 kg" },
        { label: t(lang, "transit.spec.transitTime"), value: "120h" },
        { label: t(lang, "transit.spec.propulsion"), value: "LH2/LOX" },
      ],
      extended: [
        { label: t(lang, "transit.spec.length"), value: "92m" },
        { label: t(lang, "transit.spec.diameter"), value: "10m" },
        { label: t(lang, "transit.spec.reusability"), value: t(lang, "transit.value.fullStage1") },
        { label: t(lang, "transit.spec.firstFlight"), value: "2029" },
      ],
    },
    {
      kind: t(lang, "transit.passenger"),
        name: t(lang, "transit.vehicle.transitClassA"),
      rows: [
        { label: t(lang, "transit.spec.capacity"), value: "84 PAX" },
        { label: t(lang, "transit.spec.transitTime"), value: "68h" },
        { label: t(lang, "transit.spec.comfortLevel"), value: t(lang, "transit.value.gradeA") },
      ],
      extended: [
        { label: t(lang, "transit.spec.cabinPressure"), value: "101.3 kPa" },
        { label: t(lang, "transit.spec.radiationShield"), value: t(lang, "transit.value.radiationClass4") },
        { label: t(lang, "transit.spec.artificialGravity"), value: t(lang, "transit.value.rotation") },
        { label: t(lang, "transit.spec.lifeSupport"), value: t(lang, "transit.value.closedLoop") },
      ],
    },
    {
      kind: t(lang, "transit.research"),
        name: t(lang, "transit.vehicle.researchVessel"),
      rows: [
        { label: t(lang, "transit.spec.crew"), value: "12" },
        { label: t(lang, "transit.spec.missionDuration"), value: "180 days" },
        { label: t(lang, "transit.spec.labModules"), value: "4" },
      ],
      extended: [
        { label: t(lang, "transit.spec.power"), value: t(lang, "transit.value.nuclearThermal") },
        { label: t(lang, "transit.spec.deltaVBudget"), value: "8.2 km/s" },
        { label: t(lang, "transit.spec.commRange"), value: "2 AU" },
        { label: t(lang, "transit.spec.firstDeploy"), value: "2032" },
      ],
    },
  ];

  const SCHEDULE: Schedule[] = [
    { id: "AU-7701", dep: "Mar 15, 08:00", arr: "Mar 18, 04:30", dur: "68h 30m", status: t(lang, "transit.onTime"), ok: true, cls: t(lang, "transit.passenger") },
    { id: "AU-7702", dep: "Mar 16, 14:00", arr: "Mar 19, 10:15", dur: "68h 15m", status: t(lang, "transit.onTime"), ok: true, cls: t(lang, "transit.passenger") },
    { id: "AU-C019", dep: "Mar 17, 02:00", arr: "Mar 22, 06:00", dur: "124h 00m", status: t(lang, "transit.onTime"), ok: true, cls: t(lang, "transit.cargo") },
    { id: "AU-7703", dep: "Mar 18, 08:00", arr: "Mar 21, 04:45", dur: "68h 45m", status: t(lang, "transit.boarding"), cls: t(lang, "transit.passenger") },
    { id: "AU-R004", dep: "Mar 20, 22:00", arr: "Mar 24, 18:00", dur: "92h 00m", status: t(lang, "transit.scheduled"), cls: t(lang, "transit.research") },
  ];

  return (
    <div className="page">
      <PageHeader
        eyebrow={t(lang, "sub.transit.eyebrow")}
        title={t(lang, "sub.transit.title")}
        docRef={`${t(lang, "doc.document")} AU-TR-0001`}
      />
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
        <ConceptBadge variant="simulated" />
        <span className="label">{t(lang, "transit.disclaimer")}</span>
      </div>

      <section data-fade>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 64 }}>
          <Image
            src="/assets/transit-spacecraft.png"
            alt="AUREN Transit spacecraft — 3D render of the passenger transit vehicle"
            width={1200}
            height={800}
            style={{ width: "100%", maxWidth: 960, height: "auto", border: "1px solid var(--hairline)" }}
          />
        </div>
      </section>

      <section data-fade>
        <p className="eyebrow" style={{ marginBottom: 24 }}>{t(lang, "transit.booking")}</p>
        <div className="transit-query">
          <div className="tq-legs">
            <div className="tq-leg">
              <p className="eyebrow">{t(lang, "transit.origin")}</p>
              <div className="tq-code">ERT</div>
              <div className="tq-sub">{t(lang, "transit.earthGatewayTerminal")}</div>
            </div>
            <div className="tq-arrow" aria-hidden="true">
              <span className="line" />
              <svg width="16" height="16" viewBox="0 0 16 16">
                <path d="M2 8h12M10 4l4 4-4 4" stroke="#1C1C1E" strokeWidth="1" fill="none" />
              </svg>
              <span className="line" />
            </div>
            <div className="tq-leg right">
              <p className="eyebrow">{t(lang, "transit.destination")}</p>
              <div className="tq-code">LSB</div>
              <div className="tq-sub">{t(lang, "transit.lunarStationBravo")}</div>
            </div>
          </div>
          <div className="tq-meta">
            <div className="tq-field">
              <span className="label">{t(lang, "transit.departure")}</span>
              <span className="value">2034.03.15 — 08:00 UTC</span>
            </div>
            <div className="tq-field">
              <span className="label">{t(lang, "transit.arrival")}</span>
              <span className="value">2034.03.18 — 04:30 UTC</span>
            </div>
            <div className="tq-field">
              <span className="label">{t(lang, "transit.duration")}</span>
              <span className="value">68h 30m</span>
            </div>
          </div>
        </div>
      </section>

      <section data-fade>
        <p className="eyebrow" style={{ marginBottom: 24 }}>{t(lang, "transit.route")}</p>
        <RouteMap lang={lang} />
      </section>

      <section data-fade>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 64 }}>
          <Image
            src="/assets/terminal-ert.png"
            alt="AUREN Terminal ERT — architectural render of the Earth terminal"
            width={1200}
            height={800}
            style={{ width: "100%", maxWidth: 960, height: "auto", border: "1px solid var(--hairline)" }}
          />
        </div>
      </section>

      <section data-fade>
        <p className="eyebrow" style={{ marginBottom: 8, display: "flex", alignItems: "center", gap: 12 }}>
          {t(lang, "transit.fleet")}
          <ConceptBadge variant="simulated" />
        </p>
        <div className="fleet">
          {VEHICLES.map((v) => (
            <Accordion
              key={v.name}
              kind={v.kind}
              name={v.name}
              base={v.rows}
              extended={v.extended}
            />
          ))}
        </div>
      </section>

      <section data-fade>
        <p className="eyebrow" style={{ marginBottom: 8, display: "flex", alignItems: "center", gap: 12 }}>
          {t(lang, "transit.cabin")}
          <ConceptBadge variant="simulated" />
        </p>
        <div className="cabin-table">
          {[
            { name: t(lang, "transit.cabin.std"), desc: t(lang, "transit.cabin.std.desc"), price: "12,400" },
            { name: t(lang, "transit.cabin.prem"), desc: t(lang, "transit.cabin.prem.desc"), price: "45,800" },
            { name: t(lang, "transit.cabin.priv"), desc: t(lang, "transit.cabin.priv.desc"), price: "128,000" },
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
                <button type="button" className="btn">{t(lang, "transit.btn")}</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section data-fade>
        <p className="eyebrow" style={{ marginBottom: 8, display: "flex", alignItems: "center", gap: 12 }}>
          {t(lang, "transit.schedule")}
          <ConceptBadge variant="simulated" />
        </p>
        <div className="schedule">
          <div className="schedule-row head">
            <span>{t(lang, "transit.schedule.flightId")}</span><span>{t(lang, "transit.schedule.departure")}</span><span>{t(lang, "transit.schedule.arrival")}</span>
            <span>{t(lang, "transit.schedule.duration")}</span><span>{t(lang, "transit.schedule.status")}</span><span>{t(lang, "transit.schedule.class")}</span>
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
