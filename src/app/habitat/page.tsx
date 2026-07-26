"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import { SITE_ROUTES } from "@/lib/site-map";
import LegacyRedirect from "@/components/layout/legacy-redirect";
import PageHeader from "@/components/sections/page-header";
import ConceptBadge from "@/components/sections/concept-badge";

type Module = {
  code: string;
  title: string;
  body: string;
  stats: { label: string; value: string }[];
  reverse?: boolean;
  art: React.ReactNode;
};

export default function HabitatPage() {
  const pathname = usePathname();
  const { lang } = useLang();

  if (pathname === "/habitat") return <LegacyRedirect href={SITE_ROUTES.habitat} />;

  const MODULES: Module[] = [
  {
    code: "ZONE B-07 / MODULE 01",
    title: t(lang, "hab.residential"),
    body: t(lang, "hab.residential.body"),
    stats: [
      { label: t(lang, "hab.units"), value: "2,400" },
      { label: t(lang, "hab.avgArea"), value: "42 m²" },
      { label: t(lang, "hab.occupancy"), value: "94.2%" },
    ],
    art: (
      <Image
        src="/assets/habitat-unit-b07.png"
        alt="AUREN Habitat residential unit — interior of module B-07"
        width={800}
        height={600}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    ),
  },
  {
    code: "AUREN HEALTH / MODULE 02",
    title: t(lang, "hab.healthcare"),
    body: t(lang, "hab.healthcare.body"),
    stats: [
      { label: t(lang, "hab.beds"), value: "120" },
      { label: t(lang, "hab.surgical"), value: "4" },
      { label: t(lang, "hab.staff"), value: t(lang, "hab.medicalPersonnel") },
    ],
    reverse: true,
    art: (
      <Image
        src="/assets/habitat-interior.png"
        alt="AUREN Habitat medical facility interior concept"
        width={800}
        height={600}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    ),
  },
  {
    code: "RESEARCH & LEARNING / MODULE 03",
    title: t(lang, "hab.education"),
    body: t(lang, "hab.education.body"),
    stats: [
      { label: t(lang, "hab.students"), value: "1,840" },
      { label: t(lang, "hab.labs"), value: "12" },
      { label: t(lang, "hab.faculty"), value: "94" },
    ],
    art: (
      <Image
        src="/assets/orbit-perspective.png"
        alt="AUREN Education module — orbital perspective view"
        width={800}
        height={600}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    ),
  },
  {
    code: "SCIENCE MODULE / MODULE 04",
    title: t(lang, "hab.research"),
    body: t(lang, "hab.research.body"),
    stats: [
      { label: t(lang, "hab.activeProjects"), value: "147" },
      { label: t(lang, "hab.researchers"), value: "320" },
      { label: t(lang, "hab.publications"), value: "890" },
    ],
    reverse: true,
    art: (
      <Image
        src="/assets/lunar-station.png"
        alt="AUREN Research module — lunar station exterior"
        width={800}
        height={600}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    ),
  },
  {
    code: "AGRICULTURE BAY / MODULE 05",
    title: t(lang, "hab.food"),
    body: t(lang, "hab.food.body"),
    stats: [
      { label: t(lang, "hab.growingArea"), value: "14,200 m²" },
      { label: t(lang, "hab.cropVarieties"), value: "240+" },
      { label: t(lang, "hab.selfSufficiency"), value: "87%" },
    ],
    art: (
      <Image
        src="/assets/moon-detail.png"
        alt="AUREN Food module — lunar surface agriculture context"
        width={800}
        height={600}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    ),
  },
  {
    code: "COMMON AREAS / MODULE 06",
    title: t(lang, "hab.culture"),
    body: t(lang, "hab.culture.body"),
    stats: [
      { label: t(lang, "hab.commonArea"), value: "8,400 m²" },
      { label: t(lang, "hab.amphiCapacity"), value: "600 seats" },
      { label: t(lang, "hab.eventsPerMonth"), value: "45+" },
    ],
    reverse: true,
    art: (
      <Image
        src="/assets/lunar-earthrise.png"
        alt="AUREN Culture module — Earth view from lunar surface"
        width={800}
        height={600}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    ),
  },
  {
    code: "PHYSICAL TRAINING / MODULE 07",
    title: t(lang, "hab.recreation"),
    body: t(lang, "hab.recreation.body"),
    stats: [
      { label: t(lang, "hab.centrifugeDia"), value: "120m" },
      { label: t(lang, "hab.simGravity"), value: "0.5g" },
      { label: t(lang, "hab.dailyUsers"), value: "4,200" },
    ],
    art: (
      <Image
        src="/assets/moon-orbit.png"
        alt="AUREN Recreation module — moon orbit perspective"
        width={800}
        height={600}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    ),
  },
];

  return (
    <>
      <div className="page" style={{ paddingBottom: 0 }}>
        <PageHeader
          eyebrow={t(lang, "sub.habitat.eyebrow")}
          title={t(lang, "sub.habitat.title")}
        docRef={`${t(lang, "doc.document")} AU-HB-0001`}
        />
        <p className="section-lead" data-fade>
          {t(lang, "sub.habitat.lead")}
        </p>
      </div>
      <section data-fade style={{ padding: "48px 24px" }}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Image
            src="/assets/habitat-unit-b07.png"
            alt="AUREN Habitat unit B-07 — interior view of a residential module"
            width={1200}
            height={800}
            style={{ width: "100%", maxWidth: 960, height: "auto", border: "1px solid var(--hairline)" }}
          />
        </div>
      </section>
      {MODULES.map((m, i) => (
        <section className="hab-screen" data-fade key={m.code}>
          <div className="hab-module" data-reverse={m.reverse ? "" : undefined}>
            <div className="hab-art" style={{ aspectRatio: "4/3", overflow: "hidden", background: "#EFEDE8" }}>{m.art}</div>
            <div className="hab-copy">
              <p className="eyebrow" style={{ display: "flex", alignItems: "center", gap: 12 }}>
                {m.code}
                <ConceptBadge variant="simulated" />
              </p>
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
      <section data-fade style={{ padding: "48px 24px" }}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Image
            src="/assets/habitat-interior.png"
            alt="AUREN Habitat interior concept — living quarter design visualization"
            width={1200}
            height={800}
            style={{ width: "100%", maxWidth: 960, height: "auto", border: "1px solid var(--hairline)" }}
          />
        </div>
      </section>
    </>
  );
}
