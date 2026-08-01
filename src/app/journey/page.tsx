"use client";

import Link from "@/components/ui/static-link";
import AssetImage from "@/components/ui/asset-image";
import ConceptBadge from "@/components/sections/concept-badge";
import PageHeader from "@/components/sections/page-header";
import { useLang } from "@/hooks/use-lang";

const copy = {
  en: {
    title: "A journey you can understand before it begins",
    lead: "A five-stage simulation showing how preparation, access, transit, arrival, and local life could remain one continuous public experience.",
    boundary: "This is not a booking flow. It creates no account, payment, eligibility decision, reservation, or real-world travel record.",
    sequenceNote: "All five stages are explained on this page. They are not links to separate sections.",
    completionTitle: "Journey overview complete",
    completionBody: "Continue to Services only if you want to understand the four user-facing capability concepts in more detail.",
    stages: [
      ["Prepare", "Understand requirements, baggage, health guidance, timing, and the decisions that still belong to you."],
      ["Access", "See where identity and permission would be requested, minimized, explained, and handed over."],
      ["Transit", "Follow route context, safety guidance, responsibility, and the next meaningful event during passage."],
      ["Arrive", "Move from vehicle status to local orientation, access, support, and surface mobility."],
      ["Continue", "Choose habitat, logistics, research, or the wider network without losing the context of the journey."],
    ],
  },
  zh: {
    title: "在出发之前，先理解完整旅程",
    lead: "一段五阶段模拟体验，说明准备、通行、运输、抵达与本地生活如何保持为连续的公共体验。",
    boundary: "这不是预订流程，不创建账户、支付、资格判断、预约或现实旅行记录。",
    sequenceNote: "五个阶段都在本页完整说明，不再作为跳往其他栏目的链接。",
    completionTitle: "旅程概览已完成",
    completionBody: "只有当你希望进一步理解四项面向用户的能力概念时，再继续进入服务。",
    stages: [
      ["准备", "理解要求、行李、健康指导、时间安排，以及仍由你决定的事项。"],
      ["通行", "查看身份与权限会在何处被请求、最小化、说明并完成交接。"],
      ["运输", "在航行中持续获得路线背景、安全指导、责任主体与下一个关键事件。"],
      ["抵达", "从运载器状态平稳转入本地导向、通行、支持与月面移动。"],
      ["继续", "选择居住、物流、科研或更大的网络，而不丢失旅程背景。"],
    ],
  },
} as const;

export default function JourneyPage() {
  const { lang } = useLang();
  const content = copy[lang];

  return (
    <main className="page journey-page">
      <PageHeader eyebrow={lang === "zh" ? "模拟旅程" : "SIMULATED JOURNEY"} title={content.title} />
      <div className="detail-intro" data-fade>
        <ConceptBadge variant="simulated" />
        <p className="section-lead">{content.lead}</p>
      </div>
      <figure className="journey-media" data-media-reveal>
        <AssetImage src="/assets/lunar-arrival-orientation.png" alt="Conceptual lunar arrival orientation hall" fill sizes="(max-width: 900px) 100vw, 1120px" loading="eager" />
      </figure>
      <p className="section-boundary-note journey-sequence-note" data-fade>{content.sequenceNote}</p>
      <section className="journey-stages" aria-label={lang === "zh" ? "模拟旅程阶段" : "Simulated journey stages"}>
        {content.stages.map(([title, body], index) => (
          <article className="journey-stage" key={title} data-fade>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div><h2>{title}</h2><p>{body}</p></div>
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
    </main>
  );
}
