"use client";

import Link from "@/components/ui/static-link";
import AssetImage from "@/components/ui/asset-image";
import ConceptBadge from "@/components/sections/concept-badge";
import PageHeader from "@/components/sections/page-header";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import { SITE_ROUTES } from "@/lib/site-map";
import { localize } from "@/lib/content";
import { servicePages } from "@/lib/service-pages";

const copy = {
  en: {
    mapTitle: "An illustrative Earth–Moon system map.",
    mapBody:
      "This is a future service and infrastructure study, not a record of active facilities, capacity, routes, or operational status.",
    mapCaption:
      "Conceptual relationships between shared access, transit, orbital coordination, and lunar arrival.",
    earth: "Earth Gateway",
    corridor: "Transit Corridor",
    l1: "Earth–Moon L1",
    orbit: "Lunar Orbit",
    station: "Lunar Station Bravo",
    mapLegend: "Illustrative relationship map — not to scale",
    roleLabel: "ROLE IN THE MAP",
    principlesLabel: "CONCEPTUAL PRINCIPLES",
    serviceEyebrow: "PUBLIC SERVICE LAYER",
    serviceTitle: "Four services, supported by one shared network",
    serviceBody:
      "Services describe the user need. This layer shows where each service depends on shared nodes and infrastructure, without creating another path through the site.",
    serviceDependencies: [
      "Earth Gateway → Transit Corridor → Lunar Orbit",
      "Lunar Station Bravo + shared infrastructure",
      "Every access and responsibility handover",
      "Transit Corridor → Lunar Station Bravo",
    ],
    dependencyLabel: "NETWORK DEPENDENCY",
    nodes: [
      {
        slug: "earth-gateway",
        index: "01",
        title: "Earth Gateway",
        body: "A proposed public-facing entry point where departure preparation, access, and orientation could become one continuous experience.",
        role: "Earth-side entry",
        principles: ["Accessible preparation", "Shared wayfinding", "Interoperable handover"],
      },
      {
        slug: "transit-corridor",
        index: "02",
        title: "Transit Corridor",
        body: "A conceptual connection between Earth departure and cislunar arrival, designed around continuity rather than a single operator.",
        role: "Transfer connection",
        principles: ["Route continuity", "Safety coordination", "Open interfaces"],
      },
      {
        slug: "l1-station",
        index: "03",
        title: "Earth–Moon L1",
        body: "A possible coordination waypoint for transfer, communications, and shared contingency planning within the Earth–Moon system.",
        role: "Coordination waypoint",
        principles: ["Shared access", "Contingency planning", "Resource handover"],
      },
      {
        slug: "lunar-orbit",
        index: "04",
        title: "Lunar Orbit",
        body: "The orbital layer connects arriving vehicles, navigation context, and descent planning before the lunar surface.",
        role: "Orbital access layer",
        principles: ["Navigation context", "Relay coordination", "Arrival sequencing"],
      },
      {
        slug: "lunar-station-bravo",
        index: "05",
        title: "Lunar Station Bravo",
        body: "A future lunar-arrival scenario that brings transit, habitat, logistics, and care into one understandable public service layer.",
        role: "Lunar arrival layer",
        principles: ["Human-scale arrival", "Shared support", "Clear next steps"],
      },
      {
        slug: "roadmap",
        index: "06",
        title: "Network Roadmap",
        body: "Expansion is only meaningful when the safety, access, and interoperability lessons of the Earth–Moon system can travel with it.",
        role: "Long-term extension",
        principles: ["Interoperability first", "No single-owner lock-in", "Measured expansion"],
      },
    ],
  },
  zh: {
    mapTitle: "一张地月系统的概念关系图。",
    mapBody:
      "这里呈现的是未来服务与基础设施研究，并非正在运行的设施、运力、航线或实时状态。",
    mapCaption: "展示共享接入、运输、轨道协调与月球抵达之间的概念关系。",
    earth: "地球门户",
    corridor: "地月运输走廊",
    l1: "地月 L1 点",
    orbit: "月球轨道",
    station: "月球站 Bravo",
    mapLegend: "概念关系图 — 非按比例绘制",
    roleLabel: "在系统中的角色",
    principlesLabel: "概念原则",
    serviceEyebrow: "公共服务层",
    serviceTitle: "四类服务，共用一张网络",
    serviceBody:
      "服务页面回答用户需要什么；这里说明每类服务依赖哪些共享节点与基础设施，不再建立另一条站内跳转路径。",
    serviceDependencies: [
      "地球门户 → 地月运输走廊 → 月球轨道",
      "月球 Bravo 站 + 共享基础设施",
      "贯穿每一次通行与责任交接",
      "地月运输走廊 → 月球 Bravo 站",
    ],
    dependencyLabel: "网络依赖",
    nodes: [
      {
        slug: "earth-gateway",
        index: "01",
        title: "地球门户",
        body: "一个面向公众的未来入口设想，让出发准备、通行与导向成为连续的体验。",
        role: "地球侧入口",
        principles: ["易理解的准备流程", "共享导向", "可互操作的交接"],
      },
      {
        slug: "transit-corridor",
        index: "02",
        title: "地月运输走廊",
        body: "连接地球出发与地月空间抵达的概念路径，强调连续协作而非由单一运营者控制。",
        role: "运输连接层",
        principles: ["路径连续性", "安全协调", "开放接口"],
      },
      {
        slug: "l1-station",
        index: "03",
        title: "地月 L1 点",
        body: "用于转移、通信与共同应急规划的潜在协调节点，位于地月系统之间。",
        role: "协调节点",
        principles: ["共享接入", "应急规划", "资源交接"],
      },
      {
        slug: "lunar-orbit",
        index: "04",
        title: "月球轨道",
        body: "连接抵达飞行器、导航环境与月面下降规划的轨道层。",
        role: "轨道接入层",
        principles: ["导航环境", "中继协调", "抵达排序"],
      },
      {
        slug: "lunar-station-bravo",
        index: "05",
        title: "月球 Bravo 站",
        body: "一个未来月球抵达情境，把运输、居住、物流与关怀整合为可理解的公共服务层。",
        role: "月球抵达层",
        principles: ["以人为尺度的抵达", "共享支持", "明确下一步"],
      },
      {
        slug: "roadmap",
        index: "06",
        title: "网络路线图",
        body: "只有当地月系统已经建立安全、接入与互操作经验，扩展到更远世界才具有意义。",
        role: "长期延展层",
        principles: ["互操作优先", "避免单一控制", "审慎扩展"],
      },
    ],
  },
} as const;

export default function NetworkPage() {
  const { lang } = useLang();
  const content = copy[lang];

  return (
    <div className="page">
      <PageHeader
        eyebrow={t(lang, "sub.network.eyebrow")}
        title={t(lang, "sub.network.title")}
      />

      <section data-fade aria-labelledby="network-concept-title">
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <ConceptBadge variant="conceptual" />
          <span className="label">{content.mapLegend}</span>
        </div>
        <h2 id="network-concept-title" className="section-title" style={{ maxWidth: 760, margin: 0 }}>
          {content.mapTitle}
        </h2>
        <p className="section-lead" style={{ marginBottom: 40 }}>
          {content.mapBody}
        </p>

        <div className="network-overview-map">
          <figure
            aria-describedby="network-map-caption"
            className="network-map-figure"
          >
            <svg
              viewBox="0 0 1200 430"
              aria-hidden="true"
              className="network-map-svg"
            >
              <path d="M105 282 C330 378 540 110 810 205 C925 246 1000 230 1080 196" fill="none" stroke="var(--orbit-blue)" strokeDasharray="5 8" strokeWidth="1.25" opacity="0.72" />
              <path d="M715 255 C835 62 1108 70 1152 236" fill="none" stroke="var(--hairline)" strokeWidth="1" />
              <circle cx="105" cy="282" r="7" fill="var(--moon)" stroke="var(--orbit-blue)" strokeWidth="1.25" />
              <circle cx="410" cy="254" r="6" fill="var(--moon)" stroke="var(--orbit-blue)" strokeWidth="1.25" />
              <circle cx="650" cy="190" r="6" fill="var(--moon)" stroke="var(--orbit-blue)" strokeWidth="1.25" />
              <circle cx="850" cy="220" r="6" fill="var(--moon)" stroke="var(--orbit-blue)" strokeWidth="1.25" />
              <circle cx="1060" cy="204" r="6" fill="var(--moon)" stroke="var(--orbit-blue)" strokeWidth="1.25" />
            </svg>

            <div className="network-map-earth">
              <span />
            </div>
            <div className="network-map-label network-map-label--earth">
              {content.earth}
            </div>
            <div className="network-map-label network-map-label--corridor">
              {content.corridor}
            </div>
            <div className="network-map-label network-map-label--l1">
              {content.l1}
            </div>
            <div className="network-map-label network-map-label--orbit">
              {content.orbit}
            </div>
            <div className="network-map-label network-map-label--station">
              {content.station}
            </div>
            <AssetImage
              src="/assets/lunar-globe-transparent.png"
              alt=""
              width={1254}
              height={1254}
              aria-hidden="true"
              className="network-map-moon"
              loading="eager"
            />
            <figcaption id="network-map-caption" className="network-map-caption label">
              {content.mapCaption}
            </figcaption>
          </figure>
          <ol className="network-map-mobile" aria-label={content.mapLegend}>
            {[content.earth, content.corridor, content.l1, content.orbit, content.station].map((label, index) => (
              <li key={label}>
                <span>{`0${index + 1}`}</span>
                <strong>{label}</strong>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="network-service-layer" data-fade aria-labelledby="network-service-title">
        <div className="network-service-heading">
          <p className="eyebrow">{content.serviceEyebrow}</p>
          <h2 id="network-service-title" className="section-title">{content.serviceTitle}</h2>
          <p className="section-lead">{content.serviceBody}</p>
        </div>
        <div className="network-service-grid">
          {servicePages.map((service, index) => (
            <article className="network-service-item" key={service.slug}>
              <div className="network-service-media">
                <AssetImage
                  src={service.image.src}
                  nightSrc={service.image.nightSrc}
                  alt={service.image.alt}
                  fill
                  sizes="(max-width: 700px) 100vw, 25vw"
                />
              </div>
              <div className="network-service-copy">
                <span className="service-code">{String(index + 1).padStart(2, "0")}</span>
                <h3>{localize(service.title, lang)}</h3>
                <p>{localize(service.summary, lang)}</p>
                <div className="network-service-dependency">
                  <span>{content.dependencyLabel}</span>
                  <strong>{content.serviceDependencies[index]}</strong>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section data-fade>
        <Link href={SITE_ROUTES.networkInfrastructure} prefetch={false} className="text-link">
          {t(lang, "net.infrastructureCta")}
        </Link>

        <div className="net-timeline" style={{ marginTop: 72 }}>
          {content.nodes.map((node) => (
            <article className="net-node is-future" data-fade key={node.index}>
              <span className="net-dot" aria-hidden="true" />
              <div className="net-body">
                <p className="eyebrow" style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  {node.index}
                  <ConceptBadge variant="conceptual" />
                </p>
                <h2 className="net-title">{node.title}</h2>
                <p className="net-body">{node.body}</p>
                <Link className="text-link" href={`/network/${node.slug}`} prefetch={false}>
                  {lang === "zh" ? "查看节点" : "View node"} <span aria-hidden="true">→</span>
                </Link>
              </div>
              <div className="net-metric-field">
                <p className="eyebrow">{content.roleLabel}</p>
                <p style={{ margin: "16px 0 0", color: "var(--graphite)", fontSize: 20, fontWeight: 300, lineHeight: 1.25 }}>
                  {node.role}
                </p>
              </div>
              <div className="panel net-spec">
                <p className="eyebrow">{content.principlesLabel}</p>
                <ul style={{ display: "grid", gap: 12, margin: "16px 0 0", padding: 0, listStyle: "none" }}>
                  {node.principles.map((principle) => (
                    <li key={principle} className="label" style={{ display: "flex", gap: 10, alignItems: "baseline" }}>
                      <span aria-hidden="true" style={{ color: "var(--orbit-blue)" }}>—</span>
                      {principle}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
