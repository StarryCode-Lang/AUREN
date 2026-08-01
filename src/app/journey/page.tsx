"use client";

import Link from "next/link";
import AssetImage from "@/components/ui/asset-image";
import ConceptBadge from "@/components/sections/concept-badge";
import PageHeader from "@/components/sections/page-header";
import { useLang } from "@/hooks/use-lang";

const copy = {
  en: {
    title: "A journey you can understand before it begins",
    lead: "A five-stage simulation showing how preparation, access, transit, arrival, and local life could remain one continuous public experience.",
    boundary: "This is not a booking flow. It creates no account, payment, eligibility decision, reservation, or real-world travel record.",
    stages: [
      ["Prepare", "Understand requirements, baggage, health guidance, timing, and the decisions that still belong to you.", "/explore/earth-gateway"],
      ["Access", "See where identity and permission would be requested, minimized, explained, and handed over.", "/services/identity"],
      ["Transit", "Follow route context, safety guidance, responsibility, and the next meaningful event during passage.", "/services/transit"],
      ["Arrive", "Move from vehicle status to local orientation, access, support, and surface mobility.", "/explore/lunar-station"],
      ["Continue", "Choose habitat, logistics, research, or the wider network without losing the context of the journey.", "/network"],
    ],
  },
  zh: {
    title: "在出发之前，先理解完整旅程",
    lead: "一段五阶段模拟体验，说明准备、通行、运输、抵达与本地生活如何保持为连续的公共体验。",
    boundary: "这不是预订流程，不创建账户、支付、资格判断、预约或现实旅行记录。",
    stages: [
      ["准备", "理解要求、行李、健康指导、时间安排，以及仍由你决定的事项。", "/explore/earth-gateway"],
      ["通行", "查看身份与权限会在何处被请求、最小化、说明并完成交接。", "/services/identity"],
      ["运输", "在航行中持续获得路线背景、安全指导、责任主体与下一个关键事件。", "/services/transit"],
      ["抵达", "从运载器状态平稳转入本地导向、通行、支持与月面移动。", "/explore/lunar-station"],
      ["继续", "选择居住、物流、科研或更大的网络，而不丢失旅程背景。", "/network"],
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
      <section className="journey-stages" aria-label={lang === "zh" ? "模拟旅程阶段" : "Simulated journey stages"}>
        {content.stages.map(([title, body, href], index) => (
          <Link className="journey-stage" href={href} key={title} data-fade>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div><h2>{title}</h2><p>{body}</p></div>
            <b aria-hidden="true">→</b>
          </Link>
        ))}
      </section>
      <section className="detail-boundary" data-fade>
        <p className="eyebrow">{lang === "zh" ? "体验边界" : "EXPERIENCE BOUNDARY"}</p>
        <p>{content.boundary}</p>
      </section>
      <div className="concept-landing-actions">
        <Link className="text-link" href="/services">← {lang === "zh" ? "返回服务" : "Services"}</Link>
        <Link className="text-link" href="/network">{lang === "zh" ? "理解完整网络" : "Understand the network"} →</Link>
      </div>
    </main>
  );
}
