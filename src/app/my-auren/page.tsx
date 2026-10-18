"use client";

import Link from "@/components/ui/static-link";
import ConceptBadge from "@/components/ui/concept-badge";
import PageHeader from "@/components/ui/page-header";
import { useLang } from "@/components/providers/language-provider";
import MyAurenCenter from "@/components/journey/my-auren-center";
import { getJourneyCopy } from "@/components/journey/journey-copy";

const copy = {
  en: {
    title: "Local continuity without an account",
    lead: "My AUREN controls allow-listed simulated Journey records in this browser. It does not create a profile, cloud history, identity, or remote copy.",
    rights: "Any future version must provide minimum collection, clear purpose, withdrawal, deletion, portability, and auditable emergency access before accepting user data.",
  },
  zh: {
    title: "不创建账户的本地连续性",
    lead: "My AUREN 只控制当前浏览器内白名单模拟 Journey 记录，不创建个人资料、云端历史、真实身份或远端副本。",
    rights: "任何未来版本在接收用户数据前，都必须提供最小收集、明确目的、撤回、删除、可携带性与可审计的紧急访问。",
  },
} as const;

export default function MyAurenPage() {
  const { lang } = useLang();
  const content = copy[lang];
  const journey = getJourneyCopy(lang);
  return (
    <div className="page my-auren-page">
      <PageHeader eyebrow={lang === "zh" ? "我的 AUREN / 本设备" : "MY AUREN / LOCAL DEVICE"} title={content.title} />
      <div className="detail-intro" data-fade><ConceptBadge variant="simulated" /><p className="section-lead">{content.lead}</p></div>
      <MyAurenCenter />
      <noscript><style>{`html[data-lang-ready="false"] .site-main, html[data-lang-ready="false"] .site-nav, html[data-lang-ready="false"] .site-footer { visibility: visible !important; } [class*="interactiveShell"] { display: none !important; }`}</style><section className="detail-boundary"><p className="eyebrow">INTERACTION UNAVAILABLE / 交互不可用</p><p>{journey.noJsBody}</p><p lang="zh-CN">未启用 JavaScript。五阶段说明与模拟边界仍然可读。只有当你希望创建本地、非运营 Journey 记录时才需要启用 JavaScript。</p></section></noscript>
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
