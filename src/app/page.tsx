"use client";

import Link from "@/components/ui/static-link";
import { useRef } from "react";
import { useLang } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";
import { SITE_ROUTES } from "@/lib/site-map";
import AIRouter from "@/components/ai/AIRouter";
import SafetyTrust from "@/components/home/safety-trust";
import FinalCTA from "@/components/home/final-cta";
import LunarReveal from "@/components/motion/lunar-reveal";
import AssetImage from "@/components/ui/asset-image";
import { localize } from "@/content/records";
import { JOURNEY_STAGES } from "@/content/journey";
import { aurenConfig } from "@/lib/auren-config";

const SERVICE_HREFS = [
  SITE_ROUTES.transit,
  SITE_ROUTES.identity,
  SITE_ROUTES.habitat,
  SITE_ROUTES.logistics,
] as const;

export default function Home() {
  const { lang } = useLang();
  const lunarSequenceRef = useRef<HTMLDivElement>(null);

  return (
    <div className="home-page">
      <div className="home-lunar-sequence" ref={lunarSequenceRef}>
        {/* ── 01 Hero ── */}
        <section className="screen home-hero">
          <p className="eyebrow-top">{t(lang, "home.hero.kicker")}</p>
          <div className="home-hero-inner">
            <h1 className={`home-headline${lang === "en" ? " is-en" : ""}`}>
              {t(lang, "brand.slogan")}
            </h1>
            <p className="home-sub">{t(lang, "hero.description")}</p>
            {aurenConfig.enableAIRouting ? <div className="home-ai-slot"><AIRouter /></div> : null}
          </div>
          <span className="scroll-cue" data-motion-loop aria-hidden="true">
            ↓ {t(lang, "hero.scroll").replace(/↓\s*/, "")}
          </span>
        </section>

        {/* ── 02 Reveal — the same lunar surface, widened into Earth–Moon scale ── */}
        <LunarReveal scopeRef={lunarSequenceRef} />
      </div>

      {/* ── 03 Definition — Past, present, future ── */}
      <section className="home-definition" id="definition" data-fade>
        <p className="eyebrow">{t(lang, "home.definition.eyebrow")}</p>
        <h2 className="section-title">{t(lang, "home.definition.title")}</h2>
        <p className="section-lead">{t(lang, "home.definition.body")}</p>
        <ol className="definition-timeline">
          {["past", "present", "future"].map((time, index) => (
            <li key={time}>
              <span>{`0${index + 1}`}</span>
              <h3>{t(lang, `home.definition.${time}.title`)}</h3>
              <p>{t(lang, `home.definition.${time}.body`)}</p>
            </li>
          ))}
        </ol>
        <div className="definition-actions">
          <Link href={SITE_ROUTES.archive} className="text-link">{t(lang, "home.definition.archive")} →</Link>
          <Link href={SITE_ROUTES.missions} className="text-link">{t(lang, "home.definition.missions")} →</Link>
        </div>
      </section>

      {/* ── 04 Earth-Moon Path — 4 step visualization ── */}
      <section className="home-path" id="path" data-fade>
        <p className="eyebrow">{t(lang, "home.path.eyebrow")}</p>
        <h2 className="section-title">{t(lang, "home.path.title")}</h2>
        <div className="path-steps">
          {[1, 2, 3, 4].map((i) => (
            <article className="path-step" key={i}>
              <span className="path-num">{`0${i}`}</span>
              <h3>{t(lang, `home.path.step${i}.title`)}</h3>
              <p>{t(lang, `home.path.step${i}.body`)}</p>
            </article>
          ))}
          <div className="path-line" aria-hidden="true" />
        </div>
        <div className="section-actions">
          <Link href={SITE_ROUTES.journey} className="text-link">{t(lang, "final.primary")} →</Link>
          <Link href={SITE_ROUTES.network} className="text-link">{t(lang, "final.secondary")} →</Link>
        </div>
      </section>

      {/* ── 05 Human Journey — 5 phase strip ── */}
      <section className="home-journey" data-fade>
        <p className="eyebrow">{t(lang, "home.journey.eyebrow")}</p>
        <h2 className="section-title">{t(lang, "home.journey.title")}</h2>
        <p className="section-lead">{t(lang, "home.journey.body")}</p>
        <ol className="journey-strip">
          {JOURNEY_STAGES.map((stage, index) => (
            <li className="journey-step" key={stage.id}>
              <span className="journey-num">{String(index + 1).padStart(2, "0")}</span>
              <span className="journey-label">{localize(stage.title, lang)}</span>
              <p>{localize(stage.summary, lang)}</p>
            </li>
          ))}
        </ol>
        <Link href={SITE_ROUTES.journey} className="text-link journey-overview-link">
          {lang === "zh" ? "查看完整旅程" : "View the complete journey"} →
        </Link>
      </section>

      {/* ── 06 Service System — 4 service cards ── */}
      <section className="home-service" data-fade>
        <p className="eyebrow">{t(lang, "home.service.eyebrow")}</p>
        <h2 className="section-title">{t(lang, "home.service.title")}</h2>
        <div className="service-grid">
          {[1, 2, 3, 4].map((i) => (
            <article className="service-item" key={i}>
              <span className="service-num">{`0${i}`}</span>
              <h3>{t(lang, `home.service.0${i}.name`)}</h3>
              <p>{t(lang, `home.service.0${i}.body`)}</p>
              <Link href={SERVICE_HREFS[i - 1]} className="text-link">
                {t(lang, "home.service.open")} →
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* ── 07 Network — one Earth–Moon relationship visual ── */}
      <section className="home-network" data-fade>
        <p className="eyebrow">{t(lang, "home.network.eyebrow")}</p>
        <h2 className="section-title">{t(lang, "home.network.title")}</h2>
        <p className="section-lead">{t(lang, "home.network.body")}</p>
        <figure className="home-network-visual" data-media-reveal>
          <AssetImage src="/assets/earth-moon-network-concept-day.webp" nightSrc="/assets/earth-moon-network-concept.webp" alt="Conceptual Earth–Moon network relationship" fill sizes="(max-width: 900px) 100vw, 1200px" />
        </figure>
        <Link href={SITE_ROUTES.network} className="text-link">
          {t(lang, "home.network.cta")} →
        </Link>
      </section>

      {/* ── 08 Safety & Trust ── */}
      <SafetyTrust />

      {/* ── 09 Final CTA ── */}
      <FinalCTA />
    </div>
  );
}
