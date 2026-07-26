"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import { SITE_ROUTES } from "@/lib/site-map";
import LegacyRedirect from "@/components/layout/legacy-redirect";
import PageHeader from "@/components/sections/page-header";
import TypeCard from "@/components/sections/type-card";
import ConceptBadge from "@/components/sections/concept-badge";

export default function IdentityPage() {
  const pathname = usePathname();
  const { lang } = useLang();

  if (pathname === "/identity") return <LegacyRedirect href={SITE_ROUTES.identity} />;

  const TYPES = [
    { num: "01", name: t(lang, "id.type.citizen"), body: t(lang, "id.type.citizen.body") },
    { num: "02", name: t(lang, "id.type.visitor"), body: t(lang, "id.type.visitor.body") },
    { num: "03", name: t(lang, "id.type.researcher"), body: t(lang, "id.type.researcher.body") },
    { num: "04", name: t(lang, "id.type.crew"), body: t(lang, "id.type.crew.body") },
    { num: "05", name: t(lang, "id.type.operator"), body: t(lang, "id.type.operator.body") },
    { num: "06", name: t(lang, "id.type.system"), body: t(lang, "id.type.system.body") },
  ];

  return (
    <div className="page">
      <PageHeader
        eyebrow={t(lang, "sub.identity.eyebrow")}
        title={t(lang, "sub.identity.title")}
        docRef={`${t(lang, "doc.documentNo")} AU-IDB-0001`}
      />

      <section data-fade>
        <p className="eyebrow" style={{ margin: "0 0 32px", display: "flex", alignItems: "center", gap: 12 }}>
          {t(lang, "id.documentTitle")}
          <ConceptBadge variant="simulated" />
        </p>
        <div className="id-stage" style={{ display: "flex", justifyContent: "center" }}>
          <Image
            src="/assets/id-card-mockup.png"
            alt="AUREN identity card — design reference"
            width={800}
            height={500}
            style={{ width: "100%", maxWidth: 640, height: "auto", border: "1px solid var(--hairline)" }}
          />
        </div>
      </section>

      <section data-fade>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 64 }}>
          <Image
            src="/assets/eva-suit.png"
            alt="AUREN EVA spacesuit identity system — suit ID panel and wearer identification"
            width={800}
            height={600}
            style={{ width: "100%", maxWidth: 720, height: "auto", border: "1px solid var(--hairline)", padding: 8 }}
          />
        </div>
      </section>

      <section data-fade>
        <p className="eyebrow" style={{ margin: "0 0 32px" }}>{t(lang, "id.types.eyebrow")}</p>
        <div className="id-types">
          {TYPES.map((t) => (
            <TypeCard key={t.name} num={t.num} name={t.name} body={t.body} />
          ))}
        </div>
      </section>

      <section data-fade>
        <p className="eyebrow" style={{ margin: "0 0 32px", display: "flex", alignItems: "center", gap: 12 }}>
          {t(lang, "id.passportBrand")}
          <ConceptBadge variant="simulated" />
        </p>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Image
            src="/assets/identity-document.png"
            alt="AUREN interworld passport — design reference"
            width={1280}
            height={720}
            style={{ width: "100%", maxWidth: 960, height: "auto", border: "1px solid var(--hairline)" }}
          />
        </div>
      </section>

      <section data-fade>
        <p className="eyebrow" style={{ margin: "0 0 32px", display: "flex", alignItems: "center", gap: 12 }}>
          {t(lang, "id.boarding.eyebrow")}
          <ConceptBadge variant="simulated" />
        </p>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Image
            src="/assets/boarding-pass.png"
            alt="AUREN boarding pass — design reference"
            width={1774}
            height={887}
            style={{ width: "100%", maxWidth: 960, height: "auto", border: "1px solid var(--hairline)" }}
          />
        </div>
      </section>
    </div>
  );
}
