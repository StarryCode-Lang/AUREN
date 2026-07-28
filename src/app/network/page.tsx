"use client";

import Link from "next/link";
import AssetImage from "@/components/ui/asset-image";
import ConceptBadge from "@/components/sections/concept-badge";
import PageHeader from "@/components/sections/page-header";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import { networkPages } from "@/lib/section-pages";
import { SITE_ROUTES } from "@/lib/site-map";

type NetworkNode = {
  index: string;
  title: string;
  body: string;
  role: string;
  principles: string[];
};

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
    nodes: [
      {
        index: "01",
        title: "Earth Gateway",
        body: "A proposed public-facing entry point where departure preparation, access, and orientation could become one continuous experience.",
        role: "Earth-side entry",
        principles: ["Accessible preparation", "Shared wayfinding", "Interoperable handover"],
      },
      {
        index: "02",
        title: "Transit Corridor",
        body: "A conceptual connection between Earth departure and cislunar arrival, designed around continuity rather than a single operator.",
        role: "Transfer connection",
        principles: ["Route continuity", "Safety coordination", "Open interfaces"],
      },
      {
        index: "03",
        title: "Earth–Moon L1",
        body: "A possible coordination waypoint for transfer, communications, and shared contingency planning within the Earth–Moon system.",
        role: "Coordination waypoint",
        principles: ["Shared access", "Contingency planning", "Resource handover"],
      },
      {
        index: "04",
        title: "Lunar Orbit",
        body: "The orbital layer connects arriving vehicles, navigation context, and descent planning before the lunar surface.",
        role: "Orbital access layer",
        principles: ["Navigation context", "Relay coordination", "Arrival sequencing"],
      },
      {
        index: "05",
        title: "Lunar Station Bravo",
        body: "A future lunar-arrival scenario that brings transit, habitat, logistics, and care into one understandable public service layer.",
        role: "Lunar arrival layer",
        principles: ["Human-scale arrival", "Shared support", "Clear next steps"],
      },
      {
        index: "06",
        title: "Future Destinations",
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
    station: "月球 Bravo 站",
    mapLegend: "概念关系图 — 非按比例绘制",
    roleLabel: "在系统中的角色",
    principlesLabel: "概念原则",
    nodes: [
      {
        index: "01",
        title: "地球门户",
        body: "一个面向公众的未来入口设想，让出发准备、通行与导向成为连续的体验。",
        role: "地球侧入口",
        principles: ["易理解的准备流程", "共享导向", "可互操作的交接"],
      },
      {
        index: "02",
        title: "地月运输走廊",
        body: "连接地球出发与地月空间抵达的概念路径，强调连续协作而非由单一运营者控制。",
        role: "运输连接层",
        principles: ["路径连续性", "安全协调", "开放接口"],
      },
      {
        index: "03",
        title: "地月 L1 点",
        body: "用于转移、通信与共同应急规划的潜在协调节点，位于地月系统之间。",
        role: "协调节点",
        principles: ["共享接入", "应急规划", "资源交接"],
      },
      {
        index: "04",
        title: "月球轨道",
        body: "连接抵达飞行器、导航环境与月面下降规划的轨道层。",
        role: "轨道接入层",
        principles: ["导航环境", "中继协调", "抵达排序"],
      },
      {
        index: "05",
        title: "月球 Bravo 站",
        body: "一个未来月球抵达情境，把运输、居住、物流与关怀整合为可理解的公共服务层。",
        role: "月球抵达层",
        principles: ["以人为尺度的抵达", "共享支持", "明确下一步"],
      },
      {
        index: "06",
        title: "未来目的地",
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

        <div style={{ overflowX: "auto", borderTop: "1px solid var(--hairline)", borderBottom: "1px solid var(--hairline)" }}>
          <figure
            aria-describedby="network-map-caption"
            style={{ position: "relative", minWidth: 760, minHeight: 430, margin: 0, overflow: "hidden" }}
          >
            <svg
              viewBox="0 0 1200 430"
              aria-hidden="true"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            >
              <path d="M105 282 C330 378 540 110 810 205 C925 246 1000 230 1080 196" fill="none" stroke="var(--orbit-blue)" strokeDasharray="5 8" strokeWidth="1.25" opacity="0.72" />
              <path d="M715 255 C835 62 1108 70 1152 236" fill="none" stroke="var(--hairline)" strokeWidth="1" />
              <circle cx="105" cy="282" r="7" fill="var(--moon)" stroke="var(--orbit-blue)" strokeWidth="1.25" />
              <circle cx="410" cy="254" r="6" fill="var(--moon)" stroke="var(--orbit-blue)" strokeWidth="1.25" />
              <circle cx="650" cy="190" r="6" fill="var(--moon)" stroke="var(--orbit-blue)" strokeWidth="1.25" />
              <circle cx="850" cy="220" r="6" fill="var(--moon)" stroke="var(--orbit-blue)" strokeWidth="1.25" />
              <circle cx="1060" cy="204" r="6" fill="var(--moon)" stroke="var(--orbit-blue)" strokeWidth="1.25" />
            </svg>

            <div style={{ position: "absolute", left: "7%", top: "66%", width: 58, height: 58, borderRadius: "50%", border: "1px solid rgba(26, 58, 92, 0.45)", display: "grid", placeItems: "center" }}>
              <span style={{ width: 34, height: 34, borderRadius: "50%", background: "radial-gradient(circle at 35% 28%, #b8c8d7 0 10%, #587490 11% 34%, #1a3a5c 35% 69%, #102337 70%)" }} />
            </div>
            <div style={{ position: "absolute", left: "7%", top: "calc(66% + 72px)", color: "var(--system-gray)", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase" }}>
              {content.earth}
            </div>
            <div style={{ position: "absolute", left: "31%", top: "calc(57% + 24px)", color: "var(--system-gray)", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase" }}>
              {content.corridor}
            </div>
            <div style={{ position: "absolute", left: "50%", top: "calc(40% - 32px)", color: "var(--system-gray)", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase" }}>
              {content.l1}
            </div>
            <div style={{ position: "absolute", left: "66%", top: "calc(51% + 24px)", color: "var(--system-gray)", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase" }}>
              {content.orbit}
            </div>
            <div style={{ position: "absolute", right: "6%", top: "calc(47% + 28px)", color: "var(--system-gray)", fontSize: 11, letterSpacing: "0.14em", textAlign: "right", textTransform: "uppercase" }}>
              {content.station}
            </div>
            <AssetImage
              src="/assets/lunar-globe-v1.png"
              alt=""
              width={1024}
              height={1024}
              aria-hidden="true"
              style={{ position: "absolute", right: -64, top: -126, width: 440, height: 440, objectFit: "cover", mixBlendMode: "multiply", opacity: 0.9 }}
            />
            <figcaption id="network-map-caption" className="label" style={{ position: "absolute", left: 24, bottom: 22, maxWidth: 430 }}>
              {content.mapCaption}
            </figcaption>
          </figure>
        </div>
      </section>

      <section data-fade>
        <Link href={SITE_ROUTES.networkInfrastructure} className="text-link">
          {t(lang, "net.infrastructureCta")}
        </Link>

        <div className="net-timeline" style={{ marginTop: 72 }}>
          {content.nodes.map((node, index) => (
            <article className="net-node is-future" data-fade key={node.index}>
              <span className="net-dot" aria-hidden="true" />
              <div className="net-body">
                <p className="eyebrow" style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  {node.index}
                  <ConceptBadge variant="conceptual" />
                </p>
                <h2 className="net-title">{node.title}</h2>
                <p className="net-body">{node.body}</p>
                <Link className="text-link" href={`/network/${networkPages[index].slug}`}>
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
