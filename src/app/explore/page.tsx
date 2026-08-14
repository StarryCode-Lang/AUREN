"use client";

import Link from "@/components/ui/static-link";
import AssetImage from "@/components/ui/asset-image";
import ConceptBadge from "@/components/ui/concept-badge";
import PageHeader from "@/components/ui/page-header";
import { useLang } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";
import { localize } from "@/content/records";
import { explorePages } from "@/content/sections";
import { SITE_ROUTES } from "@/lib/site-map";
import { aurenConfig } from "@/lib/auren-config";

export default function ExplorePage() {
  const { lang } = useLang();
  const futureDestinations = explorePages.find((item) => item.slug === "future-destinations");
  const experiences = explorePages.filter((item) => item.slug !== "future-destinations");

  return (
    <div className="page explore-page">
      <PageHeader eyebrow={t(lang, "explore.eyebrow")} title={t(lang, "explore.title")} />

      <section className="explore-intro" data-fade>
        <div>
          <ConceptBadge variant="conceptual" />
          <p className="section-lead">{t(lang, "explore.lead")}</p>
          <p className="section-boundary-note">{lang === "zh" ? "这里回答“一个人会看到和经历什么”。服务能力请进入服务，接口与节点关系请进入网络。" : "This section answers what a person would see and experience. For service capabilities use Services; for interfaces and node relationships use Network."}</p>
        </div>
        <div className="explore-intro-media" data-media-reveal>
          <AssetImage src="/assets/lunar-arrival-orientation.webp" alt="A human-scale conceptual lunar arrival hall" fill sizes="(max-width: 800px) 100vw, 48vw" loading="eager" />
        </div>
      </section>

      <section className="explore-sequence" aria-labelledby="explore-experience-title">
        <p className="eyebrow" id="explore-experience-title">{t(lang, "explore.experience")}</p>
        <div className="explore-rows">
          {experiences.map((item) => (
            <Link className="explore-row" href={`/explore/${item.slug}`} prefetch={false} key={item.slug} data-fade>
              <div className="explore-row-copy">
                <span className="explore-index">{String(explorePages.indexOf(item) + 1).padStart(2, "0")}</span>
                <h2>{localize(item.title, lang)}</h2>
                <p>{localize(item.summary, lang)}</p>
                <span className="text-link">{lang === "zh" ? "进入体验" : "Enter experience"} <span aria-hidden="true">→</span></span>
              </div>
              <div className="explore-row-media" data-media-reveal>
                <AssetImage src={item.image!.src} nightSrc={item.image!.nightSrc} alt={localize(item.image!.alt, lang)} fill sizes="(max-width: 800px) 100vw, 42vw" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {futureDestinations ? (
        <section className="explore-future" data-fade aria-labelledby="explore-future-title">
          <p className="eyebrow">{lang === "zh" ? "体验边界" : "EXPERIENCE BOUNDARY"}</p>
          <Link className="route-index-item" href={`/explore/${futureDestinations.slug}`} prefetch={false}>
            <span>
              <strong id="explore-future-title">{localize(futureDestinations.title, lang)}</strong>
              <span>{localize(futureDestinations.summary, lang)}</span>
            </span>
            <span aria-hidden="true">→</span>
          </Link>
        </section>
      ) : null}

      <section className="explore-records" data-fade aria-labelledby="explore-records-title">
        <div>
          <p className="eyebrow" id="explore-records-title">{t(lang, "explore.records")}</p>
          <h2>{lang === "zh" ? "将过去与进行中的探索，放在清楚的时间层中" : "Keep past and ongoing exploration in clear time layers"}</h2>
        </div>
        <div className="explore-record-links">
          {aurenConfig.enableArchive ? <Link href={SITE_ROUTES.archive} prefetch={false}><strong>{t(lang, "explore.archive.title")}</strong><span>{t(lang, "explore.archive.body")}</span><b aria-hidden="true">→</b></Link> : null}
          {aurenConfig.enableMissionTracking ? <Link href={SITE_ROUTES.missions} prefetch={false}><strong>{t(lang, "explore.missions.title")}</strong><span>{t(lang, "explore.missions.body")}</span><b aria-hidden="true">→</b></Link> : null}
        </div>
      </section>
    </div>
  );
}
