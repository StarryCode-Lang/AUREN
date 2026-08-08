"use client";

import Link from "@/components/ui/static-link";
import AssetImage from "@/components/ui/asset-image";
import ConceptBadge from "@/components/sections/concept-badge";
import PageHeader from "@/components/sections/page-header";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import { SITE_ROUTES } from "@/lib/site-map";
import { localize } from "@/lib/content";
import { networkPages } from "@/lib/section-pages";
import { servicePages } from "@/lib/service-pages";

const copy = {
  en: {
    mapTitle: "An illustrative Earth–Moon system map.",
    mapBody: "This is a future service and infrastructure study, not a record of active facilities, capacity, routes, or operational status.",
    mapCaption: "Conceptual relationships between shared access, transit, orbital coordination, and lunar arrival.",
    earth: "Earth Gateway",
    corridor: "Transit Corridor",
    l1: "Earth–Moon L1",
    orbit: "Lunar Orbit",
    station: "Lunar Station Bravo",
    mapLegend: "Illustrative relationship map — not to scale",
    nodesEyebrow: "SHARED NODES",
    nodesTitle: "The handovers are the network",
    nodesBody: "Each node explains an input, an output, and a change of responsibility. The detailed page remains the single source for that node.",
    viewNode: "View node",
    infrastructure: "Shared infrastructure",
    serviceEyebrow: "SERVICE DEPENDENCIES",
    serviceTitle: "Services depend on the network; they do not replace it",
    serviceBody: "This compact index shows where each user-facing service relies on shared nodes without repeating the service catalogue.",
    dependencyLabel: "Network dependency",
    serviceDependencies: [
      "Earth Gateway → Transit Corridor → Lunar Orbit",
      "Every access and responsibility handover",
      "Lunar Station Bravo + shared infrastructure",
      "Transit Corridor → Lunar Station Bravo",
    ],
  },
  zh: {
    mapTitle: "一张地月系统的概念关系图。",
    mapBody: "这里呈现的是未来服务与基础设施研究，并非正在运行的设施、运力、航线或实时状态。",
    mapCaption: "展示共享接入、运输、轨道协调与月球抵达之间的概念关系。",
    earth: "地球门户",
    corridor: "地月运输走廊",
    l1: "地月 L1 区域",
    orbit: "月球轨道",
    station: "月球站 Bravo",
    mapLegend: "概念关系图 — 非按比例绘制",
    nodesEyebrow: "共享节点",
    nodesTitle: "交接关系构成了网络",
    nodesBody: "每个节点说明输入、输出与责任变化；节点详情页是该内容的唯一来源。",
    viewNode: "查看节点",
    infrastructure: "共享基础设施",
    serviceEyebrow: "服务依赖",
    serviceTitle: "服务依赖网络，但不能取代网络",
    serviceBody: "这个轻量索引只说明面向用户的服务依赖哪些共享节点，不再重复服务目录。",
    dependencyLabel: "网络依赖",
    serviceDependencies: [
      "地球门户 → 地月运输走廊 → 月球轨道",
      "贯穿每一次通行与责任交接",
      "月球 Bravo 站 + 共享基础设施",
      "地月运输走廊 → 月球 Bravo 站",
    ],
  },
} as const;

export default function NetworkPage() {
  const { lang } = useLang();
  const content = copy[lang];

  return (
    <div className="page network-page">
      <PageHeader eyebrow={t(lang, "sub.network.eyebrow")} title={t(lang, "sub.network.title")} />

      <section data-fade aria-labelledby="network-concept-title">
        <div className="network-concept-label">
          <ConceptBadge variant="conceptual" />
          <span className="label">{content.mapLegend}</span>
        </div>
        <h2 id="network-concept-title" className="section-title network-intro-title">{content.mapTitle}</h2>
        <p className="section-lead">{content.mapBody}</p>

        <div className="network-overview-map">
          <figure aria-describedby="network-map-caption" className="network-map-figure">
            <svg viewBox="0 0 1200 430" aria-hidden="true" className="network-map-svg">
              <path d="M105 282 C330 378 540 110 810 205 C925 246 1000 230 1080 196" fill="none" stroke="var(--orbit-blue)" strokeDasharray="5 8" strokeWidth="1.25" opacity="0.72" />
              <path d="M715 255 C835 62 1108 70 1152 236" fill="none" stroke="var(--hairline)" strokeWidth="1" />
              {[105, 410, 650, 850, 1060].map((cx, index) => (
                <circle key={cx} cx={cx} cy={[282, 254, 190, 220, 204][index]} r={index === 0 ? 7 : 6} fill="var(--moon)" stroke="var(--orbit-blue)" strokeWidth="1.25" />
              ))}
            </svg>
            <div className="network-map-earth"><span /></div>
            <div className="network-map-label network-map-label--earth">{content.earth}</div>
            <div className="network-map-label network-map-label--corridor">{content.corridor}</div>
            <div className="network-map-label network-map-label--l1">{content.l1}</div>
            <div className="network-map-label network-map-label--orbit">{content.orbit}</div>
            <div className="network-map-label network-map-label--station">{content.station}</div>
            <AssetImage src="/assets/lunar-globe-transparent.webp" alt="" width={1254} height={1254} aria-hidden="true" className="network-map-moon" loading="eager" />
            <figcaption id="network-map-caption" className="network-map-caption label">{content.mapCaption}</figcaption>
          </figure>
          <ol className="network-map-mobile" aria-label={content.mapLegend}>
            {[content.earth, content.corridor, content.l1, content.orbit, content.station].map((label, index) => (
              <li key={label}><span>{`0${index + 1}`}</span><strong>{label}</strong></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="network-node-index" data-fade aria-labelledby="network-nodes-title">
        <p className="eyebrow">{content.nodesEyebrow}</p>
        <h2 id="network-nodes-title" className="section-title">{content.nodesTitle}</h2>
        <p className="section-lead">{content.nodesBody}</p>
        <div className="route-index-list">
          {networkPages.map((node, index) => (
            <Link className="route-index-item" href={`/network/${node.slug}`} key={node.slug}>
              <span>
                <small>{String(index + 1).padStart(2, "0")} · {localize(node.eyebrow, lang)}</small>
                <strong>{localize(node.title, lang)}</strong>
                <span>{localize(node.summary, lang)}</span>
              </span>
              <span>{content.viewNode} →</span>
            </Link>
          ))}
        </div>
        <Link href={SITE_ROUTES.networkInfrastructure} className="text-link network-infrastructure-link">
          {content.infrastructure} →
        </Link>
      </section>

      <section className="network-dependencies" data-fade aria-labelledby="network-services-title">
        <p className="eyebrow">{content.serviceEyebrow}</p>
        <h2 id="network-services-title" className="section-title">{content.serviceTitle}</h2>
        <p className="section-lead">{content.serviceBody}</p>
        <ol className="definition-timeline">
          {servicePages.map((service, index) => (
            <li key={service.slug}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{localize(service.title, lang)}</h3>
              <p><strong>{content.dependencyLabel}</strong><br />{content.serviceDependencies[index]}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
