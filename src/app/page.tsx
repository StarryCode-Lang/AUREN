"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import { SITE_ROUTES } from "@/lib/site-map";
import AIRouter from "@/components/ai/AIRouter";
import ConceptBadge from "@/components/sections/concept-badge";
import SafetyTrust from "@/components/sections/safety-trust";
import FinalCTA from "@/components/sections/final-cta";
import LunarReveal from "@/components/motion/lunar-reveal";
import AssetImage from "@/components/ui/asset-image";

const ASSETS = [
  { image: "/assets/transit-vessel.png",   labelKey: "home.artifacts.vessel.label",   titleKey: "home.artifacts.vessel.title",   bodyKey: "home.artifacts.vessel.body" },
  { image: "/assets/habitat-suite.png",    labelKey: "home.artifacts.habitat.label",  titleKey: "home.artifacts.habitat.title",  bodyKey: "home.artifacts.habitat.body" },
  { image: "/assets/identity-passport.png", labelKey: "home.artifacts.identity.label", titleKey: "home.artifacts.identity.title", bodyKey: "home.artifacts.identity.body" },
] as const;

const SERVICE_HREFS = [
  SITE_ROUTES.transit,
  SITE_ROUTES.identity,
  SITE_ROUTES.habitat,
  SITE_ROUTES.logistics,
] as const;

export default function Home() {
  const { lang } = useLang();
  const [moonImageFailed, setMoonImageFailed] = useState(false);
  const lunarSequenceRef = useRef<HTMLDivElement>(null);

  return (
    <div className="home-page">
      <div className="home-lunar-sequence" ref={lunarSequenceRef}>
        <div className="lunar-sequence-viewport" aria-hidden="true">
          <div className={`lunar-sequence-moon${moonImageFailed ? " is-fallback" : ""}`}>
            {moonImageFailed ? <span className="lunar-sequence-fallback" /> : (
              <Image src="/assets/lunar-globe-v1.png" alt="" fill sizes="(max-width: 768px) 150vw, 140vw" priority onError={() => setMoonImageFailed(true)} />
            )}
          </div>
        </div>

        {/* ── 01 Hero ── */}
        <section className="screen home-hero">
          <p className="eyebrow-top">{t(lang, "home.hero.kicker")}</p>
          <div className="home-hero-inner">
            <ConceptBadge variant="concept" />
            <h1 className="home-headline">{t(lang, "hero.headline")}</h1>
            <p className="home-sub">{t(lang, "home.definition.body")}</p>
            <div className="home-ai-slot">
              <AIRouter />
            </div>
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
      </section>

      {/* ── 05 Human Journey — 5 phase strip ── */}
      <section className="home-journey" data-fade>
        <p className="eyebrow">{t(lang, "home.journey.eyebrow")}</p>
        <h2 className="section-title">{t(lang, "home.journey.title")}</h2>
        <p className="section-lead">{t(lang, "home.journey.body")}</p>
        <ol className="journey-strip">
          {[1, 2, 3, 4, 5].map((i) => (
            <li className="journey-step" key={i}>
              <span className="journey-num">{`0${i}`}</span>
              <span className="journey-label">{t(lang, `home.journey.0${i}`)}</span>
            </li>
          ))}
        </ol>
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

      {/* ── 07 Network — 3 product images ── */}
      <section className="home-network" data-fade>
        <p className="eyebrow">{t(lang, "home.network.eyebrow")}</p>
        <h2 className="section-title">{t(lang, "home.network.title")}</h2>
        <p className="section-lead">{t(lang, "home.network.body")}</p>
        <div className="artifact-grid">
          {ASSETS.map((asset) => (
            <article className="artifact-item" key={asset.image}>
              <div className="artifact-img">
                <AssetImage
                  src={asset.image}
                  alt={t(lang, asset.titleKey)}
                  width={720}
                  height={540}
                />
              </div>
              <p className="artifact-label">{t(lang, asset.labelKey)}</p>
              <h3 className="artifact-title">{t(lang, asset.titleKey)}</h3>
              <p className="artifact-body">{t(lang, asset.bodyKey)}</p>
            </article>
          ))}
        </div>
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
