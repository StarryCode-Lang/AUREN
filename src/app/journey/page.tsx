"use client";

import Link from "@/components/ui/static-link";
import AssetImage from "@/components/ui/asset-image";
import ConceptBadge from "@/components/ui/concept-badge";
import PageHeader from "@/components/ui/page-header";
import { useLang } from "@/components/providers/language-provider";
import { localize } from "@/content/records";
import { JOURNEY_STAGES } from "@/content/journey";
import JourneyExperience from "@/components/journey/journey-experience";

const copy = {
  en: {
    title: "A journey you can understand before it begins",
    lead: "A five-stage simulation showing how preparation, departure, transit, arrival, and local life could remain one continuous public experience.",
    boundary: "This is not a booking flow. It creates no account, payment, eligibility decision, reservation, or real-world travel record.",
    sequenceNote: "All five stages are explained on this page. They are not links to separate sections.",
    completionTitle: "Journey overview complete",
    completionBody: "Continue to Services only if you want to understand the four user-facing capability concepts in more detail.",
    publicStages: "Public five-stage reference",
  },
  zh: {
    title: "在出发之前，先理解完整旅程",
    lead: "一段五阶段模拟体验，说明准备、出发、运输、抵达与本地生活如何保持为连续的公共体验。",
    boundary: "这不是预订流程，不创建账户、支付、资格判断、预约或现实旅行记录。",
    sequenceNote: "五个阶段都在本页完整说明，不再作为跳往其他栏目的链接。",
    completionTitle: "旅程概览已完成",
    completionBody: "只有当你希望进一步理解四项面向用户的能力概念时，再继续进入服务。",
    publicStages: "公共五阶段参考",
  },
} as const;

export default function JourneyPage() {
  const { lang } = useLang();
  const content = copy[lang];

  return (
    <div className="page journey-page">
      <PageHeader eyebrow={lang === "zh" ? "模拟旅程" : "SIMULATED JOURNEY"} title={content.title} />
      <div className="detail-intro" data-fade>
        <ConceptBadge variant="simulated" />
        <p className="section-lead">{content.lead}</p>
      </div>
      <JourneyExperience />
      <noscript>
        <style>{`html[data-lang-ready="false"] .site-main, html[data-lang-ready="false"] .site-nav, html[data-lang-ready="false"] .site-footer { visibility: visible !important; } [class*="interactiveShell"] { display: none !important; }`}</style>
        <section className="detail-boundary">
          <p className="eyebrow">INTERACTION UNAVAILABLE / 交互不可用</p>
          <p>JavaScript is disabled. The five-stage explanation and simulation boundary remain readable, while non-working forms are not presented and no local Journey record is created.</p>
          <p lang="zh-CN">未启用 JavaScript。五阶段说明与模拟边界仍然可读，但不会显示无法工作的表单或创建本地 Journey 记录。</p>
        </section>
      </noscript>
      <figure className="journey-media" data-media-reveal>
        <AssetImage src="/assets/terminal-ert.webp" alt={lang === "zh" ? "概念地球出发门户" : "Conceptual Earth departure gateway"} fill sizes="(max-width: 900px) 100vw, 1120px" loading="eager" />
      </figure>
      <div data-fade><p className="eyebrow">{content.publicStages}</p><p className="section-boundary-note journey-sequence-note">{content.sequenceNote}</p></div>
      <section className="journey-stages" aria-label={lang === "zh" ? "模拟旅程阶段" : "Simulated journey stages"}>
        {JOURNEY_STAGES.map((stage, index) => (
          <article className="journey-stage" key={stage.id} data-fade>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div><h2>{localize(stage.title, lang)}</h2><p>{localize(stage.summary, lang)}</p></div>
          </article>
        ))}
      </section>
      <section className="detail-boundary" data-fade>
        <p className="eyebrow">{lang === "zh" ? "体验边界" : "EXPERIENCE BOUNDARY"}</p>
        <p>{content.boundary}</p>
      </section>
      <section className="journey-complete" data-fade>
        <p className="eyebrow">{lang === "zh" ? "旅程终点" : "JOURNEY END"}</p>
        <h2>{content.completionTitle}</h2>
        <p>{content.completionBody}</p>
      </section>
      <div className="concept-landing-actions">
        <Link className="text-link" href="/">← {lang === "zh" ? "返回首页" : "Home"}</Link>
        <Link className="text-link" href="/services">{lang === "zh" ? "继续了解服务" : "Continue to Services"} →</Link>
      </div>
    </div>
  );
}
