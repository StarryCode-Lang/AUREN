"use client";

import Link from "next/link";
import ConceptBadge from "@/components/sections/concept-badge";
import PageHeader from "@/components/sections/page-header";
import { useLang } from "@/hooks/use-lang";

const copy = {
  en: {
    title: "Seven layers beneath every visible service",
    lead: "Infrastructure is the horizontal support layer shared by gateways, vehicles, orbital coordination, arrival nodes, habitats, and logistics.",
    boundary: "These are interface studies, not claims of AUREN-owned facilities, operating capacity, or real emergency and medical coverage.",
    layers: [
      ["Navigation", "Maintain a shared interpretation of position, route, uncertainty, and the next safe action."],
      ["Communication", "Preserve essential meaning across delay, outage, incompatible operators, and changing control."],
      ["Energy", "Make availability, priority, storage constraints, and safe degradation understandable to dependent services."],
      ["Computing", "Separate critical local functions from optional remote services and preserve a usable offline state."],
      ["AI", "Assist with explanation and coordination while keeping high-risk decisions attributable to people and institutions."],
      ["Emergency", "Share minimal, time-limited, auditable access and make rescue independent of payment or vendor lock-in."],
      ["Medical", "Coordinate urgent meaning and continuity without turning AUREN into a healthcare provider or data owner."],
    ],
  },
  zh: {
    title: "每一项可见服务之下的七个支撑层",
    lead: "基础设施是地球门户、运载器、轨道协调、抵达节点、居住与物流共同依赖的横向支撑层。",
    boundary: "这些内容是接口研究，不代表 AUREN 拥有现实设施、运营能力，也不代表提供真实应急或医疗保障。",
    layers: [
      ["导航", "在不同系统间保持对位置、路线、不确定性与下一项安全行动的共同理解。"],
      ["通信", "在延迟、中断、运营主体不兼容和控制权变化时持续保留关键含义。"],
      ["能源", "向依赖服务清楚说明可用性、优先级、存储约束与安全降级。"],
      ["算力", "将关键本地功能与可选远程服务分离，并保留可用的离线状态。"],
      ["AI", "协助解释与协调，同时让高风险决策继续归属于明确的人与机构。"],
      ["应急", "共享最小、限时、可审计的访问，并让救援不被支付或供应商锁定阻断。"],
      ["医疗", "协调紧急含义与连续性，但不把 AUREN 描述成医疗机构或健康数据所有者。"],
    ],
  },
} as const;

export default function NetworkInfrastructurePage() {
  const { lang } = useLang();
  const content = copy[lang];
  return (
    <main className="page infrastructure-page">
      <PageHeader eyebrow={lang === "zh" ? "网络 / 横向支撑层" : "NETWORK / HORIZONTAL LAYER"} title={content.title} />
      <div className="detail-intro" data-fade><ConceptBadge variant="conceptual" /><p className="section-lead">{content.lead}</p></div>
      <section className="infrastructure-layers" aria-label={lang === "zh" ? "基础设施层" : "Infrastructure layers"}>
        {content.layers.map(([title, body], index) => (
          <article className="infrastructure-layer" data-fade key={title}>
            <span>{String(index + 1).padStart(2, "0")}</span><h2>{title}</h2><p>{body}</p>
          </article>
        ))}
      </section>
      <section className="detail-boundary" data-fade><p className="eyebrow">{lang === "zh" ? "边界" : "BOUNDARY"}</p><p>{content.boundary}</p></section>
      <section className="route-index-group" data-fade aria-labelledby="infra-continue-title">
        <p className="eyebrow" id="infra-continue-title">{lang === "zh" ? "继续" : "CONTINUE"}</p>
        <div className="route-index-list">
          <Link className="route-index-item" href="/network"><span><strong>{lang === "zh" ? "返回网络关系图" : "Return to the network map"}</strong><span>{lang === "zh" ? "查看这些支撑层服务于哪些节点。" : "See which nodes depend on these support layers."}</span></span><span aria-hidden="true">→</span></Link>
          <Link className="route-index-item" href="/company/standards"><span><strong>{lang === "zh" ? "查看标准原则" : "Review standards"}</strong><span>{lang === "zh" ? "理解哪些关键含义应保持开放与可互操作。" : "Understand which essential meanings should remain open and interoperable."}</span></span><span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </main>
  );
}
