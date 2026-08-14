"use client";

import Link from "@/components/ui/static-link";
import ConceptBadge from "@/components/ui/concept-badge";
import PageHeader from "@/components/ui/page-header";
import { useLang } from "@/components/providers/language-provider";

const copy = {
  en: {
    title: "A personal layer, deliberately not active yet",
    lead: "My AUREN defines the future boundary for user-controlled routes, permissions, documents, and service history. V1 does not create an account or collect personal data.",
    future: [
      ["Route continuity", "Save a chosen path and return to the next meaningful step."],
      ["Permission control", "See, grant, limit, and withdraw access to the minimum necessary information."],
      ["Document control", "Keep future passage documents understandable, portable, and user-controlled."],
      ["Service history", "Review completed handovers without creating an opaque behavioral profile."],
    ],
    rights: "Any future version must provide minimum collection, clear purpose, withdrawal, deletion, portability, and auditable emergency access before accepting user data.",
  },
  zh: {
    title: "一个被有意保留、尚未启用的个人层",
    lead: "我的 AUREN 定义未来由用户控制的路线、权限、文件与服务历史边界。V1 不创建账户，也不收集个人数据。",
    future: [
      ["路线连续性", "保存选择的路径，并在以后回到下一个有意义的步骤。"],
      ["权限控制", "查看、授予、限制和撤回对最少必要信息的访问。"],
      ["文件控制", "让未来通行文件保持可理解、可携带且由用户控制。"],
      ["服务历史", "复核已完成的交接，但不建立不透明的行为画像。"],
    ],
    rights: "任何未来版本在接收用户数据前，都必须提供最小收集、明确目的、撤回、删除、可携带性与可审计的紧急访问。",
  },
} as const;

export default function MyAurenPage() {
  const { lang } = useLang();
  const content = copy[lang];
  return (
    <div className="page my-auren-page">
      <PageHeader eyebrow={lang === "zh" ? "我的 AUREN / 预留" : "MY AUREN / RESERVED"} title={content.title} />
      <div className="detail-intro" data-fade><ConceptBadge variant="conceptual" /><p className="section-lead">{content.lead}</p></div>
      <section className="editorial-points" aria-label={lang === "zh" ? "未来个人空间范围" : "Future personal space scope"}>
        {content.future.map(([title, body], index) => <article className="editorial-point" data-fade key={title}><span>{String(index + 1).padStart(2, "0")}</span><h2>{title}</h2><p>{body}</p></article>)}
      </section>
      <section className="detail-boundary" data-fade><p className="eyebrow">{lang === "zh" ? "用户权利门槛" : "USER RIGHTS GATE"}</p><p>{content.rights}</p></section>
      <section className="route-index-group" data-fade aria-labelledby="my-auren-related-title">
        <p className="eyebrow" id="my-auren-related-title">{lang === "zh" ? "当前可阅读" : "AVAILABLE NOW"}</p>
        <div className="route-index-list">
          <Link className="route-index-item" href="/services/identity"><span><strong>{lang === "zh" ? "身份与通行概念" : "Identity and passage concept"}</strong><span>{lang === "zh" ? "了解用户控制与最小信息原则。" : "Understand user control and minimum-information principles."}</span></span><span aria-hidden="true">→</span></Link>
          <Link className="route-index-item" href="/company/governance"><span><strong>{lang === "zh" ? "治理原则" : "Governance principles"}</strong><span>{lang === "zh" ? "查看责任、审计与紧急访问边界。" : "Review accountability, audit, and emergency-access boundaries."}</span></span><span aria-hidden="true">→</span></Link>
        </div>
      </section>
      <Link className="text-link content-back" href="/">← {lang === "zh" ? "返回首页" : "Home"}</Link>
    </div>
  );
}
