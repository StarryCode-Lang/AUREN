"use client";

import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { SITE_ROUTES } from "@/lib/site-map";
import LegacyRedirect from "@/components/layout/legacy-redirect";
import PageHeader from "@/components/sections/page-header";
import ConceptBadge from "@/components/sections/concept-badge";

type Sys = {
  num: string;
  title: string;
  body: string;
  stats: { label: string; metric: string }[];
  diagram: React.ReactNode;
};

export default function InfrastructurePage() {
  const pathname = usePathname();
  const { lang } = useLang();

  if (pathname === "/infrastructure") return <LegacyRedirect href={SITE_ROUTES.networkInfrastructure} />;

  const SYSTEMS: Sys[] = [
  {
    num: "01", title: t(lang, "infra.nav"),
    body: t(lang, "infra.nav.body"),
    stats: [{ label: t(lang, "infra.beaconCount"), metric: "48" }, { label: t(lang, "infra.accuracy"), metric: "±0.3m" }, { label: t(lang, "infra.updateRate"), metric: "100 Hz" }],
    diagram: (
      <Image
        src="/assets/transit-spacecraft.png"
        alt="AUREN Transit spacecraft route navigation diagram"
        width={800}
        height={600}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    ),
  },
  {
    num: "02", title: t(lang, "infra.comm"),
    body: t(lang, "infra.comm.body"),
    stats: [{ label: t(lang, "infra.bandwidth"), metric: "100 Gbps" }, { label: t(lang, "infra.latency"), metric: "1.3s" }, { label: t(lang, "infra.relayNodes"), metric: "12" }],
    diagram: (
      <Image
        src="/assets/earth-from-moon.png"
        alt="Earth from lunar perspective — Earth-Moon communication relay"
        width={800}
        height={600}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    ),
  },
  {
    num: "03", title: t(lang, "infra.energy"),
    body: t(lang, "infra.energy.body"),
    stats: [{ label: t(lang, "infra.totalOutput"), metric: "840 MW" }, { label: t(lang, "infra.solarArrays"), metric: "24 km²" }, { label: t(lang, "infra.redundancy"), metric: "3×" }],
    diagram: (
      <Image
        src="/assets/moon-detail.png"
        alt="Detailed lunar surface — solar array and energy infrastructure context"
        width={800}
        height={600}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    ),
  },
  {
    num: "04", title: t(lang, "infra.logistics"),
    body: t(lang, "infra.logistics.body"),
    stats: [{ label: t(lang, "infra.cargoPerMonth"), metric: "240 t" }, { label: t(lang, "infra.rovers"), metric: "32" }, { label: t(lang, "infra.warehouses"), metric: "8" }],
    diagram: (
      <Image
        src="/assets/terminal-ert.png"
        alt="Earth Gateway Terminal — logistics and cargo hub"
        width={800}
        height={600}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    ),
  },
  {
    num: "05", title: t(lang, "infra.emergency"),
    body: t(lang, "infra.emergency.body"),
    stats: [{ label: t(lang, "infra.shelters"), metric: "24" }, { label: t(lang, "infra.evacVehicles"), metric: "6" }, { label: t(lang, "infra.responseTime"), metric: "<90s" }],
    diagram: (
      <Image
        src="/assets/eva-suit.png"
        alt="EVA suit — emergency response equipment"
        width={800}
        height={600}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    ),
  },
  {
    num: "06", title: t(lang, "infra.medical"),
    body: t(lang, "infra.medical.body"),
    stats: [{ label: t(lang, "infra.monitored"), metric: "12,000" }, { label: t(lang, "infra.aiDiagnostics"), metric: "99.2%" }, { label: t(lang, "infra.surgicalBots"), metric: "8" }],
    diagram: (
      <Image
        src="/assets/lunar-earthrise.png"
        alt="Earthrise from lunar surface — health and human life perspective"
        width={800}
        height={600}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    ),
  },
  {
    num: "07", title: t(lang, "infra.computing"),
    body: t(lang, "infra.computing.body"),
    stats: [{ label: t(lang, "infra.coreNodes"), metric: "128" }, { label: t(lang, "infra.storage"), metric: "12 EB" }, { label: t(lang, "infra.uptime"), metric: "99.999%" }],
    diagram: (
      <Image
        src="/assets/lunar-station.png"
        alt="Lunar station exterior — computing and data center core"
        width={800}
        height={600}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    ),
  },
  {
    num: "08", title: t(lang, "infra.ai"),
    body: t(lang, "infra.ai.body"),
    stats: [{ label: t(lang, "infra.activeModels"), metric: "47" }, { label: t(lang, "infra.decisionsPerDay"), metric: "2.4M" }, { label: t(lang, "infra.humanOverride"), metric: t(lang, "infra.always") }],
    diagram: (
      <Image
        src="/assets/orbit-perspective.png"
        alt="Orbit perspective — autonomous AI network and relay"
        width={800}
        height={600}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    ),
  },
];

  return (
    <div className="page">
      <PageHeader
        eyebrow={t(lang, "sub.infra.eyebrow")}
        eyebrowClass="eyebrow-blue"
        title={t(lang, "sub.infra.title")}
        docRef={`${t(lang, "doc.document")} AU-SYS-REF-01`}
      />
      <div style={{ display: "flex", justifyContent: "flex-start", marginBottom: 32 }}>
        <ConceptBadge variant="simulated" />
      </div>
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
            <div className="diagram" style={{ aspectRatio: "4/3", overflow: "hidden", background: "#EFEDE8" }}>{s.diagram}</div>
          </article>
        ))}
      </div>
    </div>
  );
}
