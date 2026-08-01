import type { LocalizedText } from "@/lib/content";

export type DetailSection = "explore" | "network" | "company";

export type DetailRelation = {
  href: string;
  label: LocalizedText;
  body: LocalizedText;
};

export const detailPerspective: Record<DetailSection, {
  label: LocalizedText;
  question: LocalizedText;
  boundary: LocalizedText;
}> = {
  explore: {
    label: { en: "SCENE PERSPECTIVE", zh: "场景视角" },
    question: { en: "What would a person encounter here?", zh: "一个人在这里会遇到什么？" },
    boundary: { en: "Explore presents places, scale, and human experience. It does not define service availability or operating infrastructure.", zh: "探索呈现地点、尺度与人的体验，不定义服务是否可用，也不声称存在运营中的基础设施。" },
  },
  network: {
    label: { en: "SYSTEM PERSPECTIVE", zh: "系统视角" },
    question: { en: "What must connect, and where does responsibility change?", zh: "哪些系统必须连接，责任在哪里发生交接？" },
    boundary: { en: "Network maps interfaces, dependencies, and handovers. It does not sell a service or describe a visitor itinerary.", zh: "网络描述接口、依赖与交接，不出售服务，也不描述游客行程。" },
  },
  company: {
    label: { en: "TRUST PERSPECTIVE", zh: "信任视角" },
    question: { en: "What commitment should govern this system?", zh: "什么承诺应当约束这套系统？" },
    boundary: { en: "Company states proposed principles and review mechanisms. It does not imply an operating corporation, workforce, or authority.", zh: "公司栏目陈述拟议原则与审查机制，不暗示存在运营中的企业、团队或权力机构。" },
  },
};

const relations: Record<string, DetailRelation[]> = {
  "explore:earth-gateway": [
    { href: "/services/identity", label: { en: "Identity and passage", zh: "身份与通行" }, body: { en: "See how minimum access information could support the departure experience.", zh: "了解最少必要的通行信息如何支持出发体验。" } },
    { href: "/network/earth-gateway", label: { en: "Earth Gateway as a node", zh: "作为节点的地球门户" }, body: { en: "Switch from the visitor scene to interfaces and responsibility handovers.", zh: "从访客场景切换到接口与责任交接。" } },
  ],
  "explore:lunar-transit": [
    { href: "/journey", label: { en: "Try the simulated journey", zh: "体验模拟旅程" }, body: { en: "Follow the complete passenger-facing sequence.", zh: "体验完整的乘客视角流程。" } },
    { href: "/network/transit-corridor", label: { en: "Transit Corridor", zh: "地月运输走廊" }, body: { en: "Understand the interfaces behind continuity in transit.", zh: "理解运输连续性背后的接口。" } },
  ],
  "explore:lunar-station": [
    { href: "/services/habitat", label: { en: "Habitat service blueprint", zh: "居住服务蓝图" }, body: { en: "Move from the arrival scene to daily support services.", zh: "从抵达场景进入日常支持服务。" } },
    { href: "/network/lunar-station-bravo", label: { en: "Bravo as a network node", zh: "作为网络节点的 Bravo" }, body: { en: "See how arrival, habitat, logistics, and care connect.", zh: "了解抵达、居住、物流与照护如何连接。" } },
  ],
  "explore:habitat-life": [
    { href: "/services/habitat", label: { en: "Habitat services", zh: "居住服务" }, body: { en: "See the systems intended to support ordinary life.", zh: "了解支持日常生活的系统。" } },
    { href: "/company/safety", label: { en: "Safety commitment", zh: "安全承诺" }, body: { en: "Review the principle that life safety comes before efficiency.", zh: "查看生命安全优先于效率的原则。" } },
  ],
  "explore:vehicles": [
    { href: "/services/logistics", label: { en: "Logistics services", zh: "物流服务" }, body: { en: "Understand the cargo meaning that the equipment must preserve.", zh: "理解设备必须持续保留的货运含义。" } },
    { href: "/network/infrastructure", label: { en: "Supporting infrastructure", zh: "支撑基础设施" }, body: { en: "Connect mobility to navigation, communications, energy, and emergency layers.", zh: "理解移动设备与导航、通信、能源及应急层的关系。" } },
  ],
  "explore:future-destinations": [
    { href: "/network/roadmap", label: { en: "Network roadmap", zh: "网络路线图" }, body: { en: "See how expansion can be discussed without inventing dates.", zh: "了解如何在不编造日期的前提下讨论扩展。" } },
    { href: "/company/standards", label: { en: "Standards before expansion", zh: "先建立标准，再扩展" }, body: { en: "Review which shared meanings should travel to any future system.", zh: "查看哪些共享含义应当随未来系统一起扩展。" } },
  ],
  "network:earth-gateway": [
    { href: "/explore/earth-gateway", label: { en: "Experience the gateway", zh: "体验地球门户" }, body: { en: "Return to the human-facing departure scene.", zh: "回到面向人的出发场景。" } },
    { href: "/services/identity", label: { en: "Identity service", zh: "身份服务" }, body: { en: "See one service that depends on this coordination node.", zh: "查看依赖这一协调节点的服务。" } },
  ],
  "network:transit-corridor": [
    { href: "/services/transit", label: { en: "Transit service", zh: "运输服务" }, body: { en: "See how corridor interfaces become a user-facing passage.", zh: "了解走廊接口如何转化为面向用户的通行。" } },
    { href: "/network/l1-station", label: { en: "Next node: Earth–Moon L1", zh: "下一节点：地月 L1" }, body: { en: "Continue through the conceptual system relationship.", zh: "沿概念系统关系继续。" } },
  ],
  "network:l1-station": [
    { href: "/network/transit-corridor", label: { en: "Previous: Transit Corridor", zh: "上一节点：运输走廊" }, body: { en: "Review the route context entering this reference node.", zh: "查看进入这一参照节点前的路线背景。" } },
    { href: "/network/lunar-orbit", label: { en: "Next: Lunar Orbit", zh: "下一节点：月球轨道" }, body: { en: "Continue to the orbital handover layer.", zh: "继续进入轨道交接层。" } },
  ],
  "network:lunar-orbit": [
    { href: "/explore/missions/lunar-reconnaissance-orbiter", label: { en: "Confirmed orbital mission", zh: "已确认的在轨任务" }, body: { en: "Keep real mission evidence separate from AUREN concepts.", zh: "将真实任务证据与 AUREN 概念保持分离。" } },
    { href: "/network/lunar-station-bravo", label: { en: "Next: Lunar arrival", zh: "下一节点：月球抵达" }, body: { en: "Continue from orbit to the conceptual surface handover.", zh: "从轨道继续到概念月面交接。" } },
  ],
  "network:lunar-station-bravo": [
    { href: "/explore/lunar-station", label: { en: "See the arrival scene", zh: "查看抵达场景" }, body: { en: "Switch from system dependencies to the visitor experience.", zh: "从系统依赖切换到访客体验。" } },
    { href: "/services/habitat", label: { en: "Habitat service", zh: "居住服务" }, body: { en: "See one public-service layer connected at this node.", zh: "查看在此节点连接的一项公共服务层。" } },
  ],
  "network:roadmap": [
    { href: "/company/standards", label: { en: "Standards", zh: "标准" }, body: { en: "Review the proposed validation gate before expansion.", zh: "查看扩展前拟议的验证门槛。" } },
    { href: "/explore/future-destinations", label: { en: "Future boundary", zh: "未来边界" }, body: { en: "See what the current Lunar System deliberately leaves out.", zh: "了解当前月球系统主动排除的内容。" } },
  ],
  "company:mission": [{ href: "/company/philosophy", label: { en: "Philosophy", zh: "理念" }, body: { en: "See how the mission becomes a design posture.", zh: "了解使命如何转化为设计姿态。" } }],
  "company:philosophy": [{ href: "/company/governance", label: { en: "Governance", zh: "治理" }, body: { en: "See how calm infrastructure remains accountable.", zh: "了解克制的基础设施如何保持责任清晰。" } }],
  "company:governance": [{ href: "/journal/shared-interfaces", label: { en: "Shared interfaces", zh: "共享接口" }, body: { en: "Read the editorial argument behind coordination without monopoly.", zh: "阅读“协作而非垄断”背后的论证。" } }],
  "company:safety": [{ href: "/services/habitat", label: { en: "Safety in habitat services", zh: "居住服务中的安全" }, body: { en: "See where the principle would affect a user-facing service.", zh: "查看这一原则会如何影响面向用户的服务。" } }],
  "company:sustainability": [{ href: "/network/infrastructure", label: { en: "Shared infrastructure", zh: "共享基础设施" }, body: { en: "See the supporting layers where duplication can be reduced.", zh: "查看可减少重复建设的支撑层。" } }],
  "company:standards": [{ href: "/journal/shared-interfaces", label: { en: "Why shared interfaces matter", zh: "共享接口为何重要" }, body: { en: "Read the longer editorial explanation.", zh: "阅读更完整的编辑型说明。" } }],
  "company:careers": [{ href: "/company/mission", label: { en: "Current mission", zh: "当前使命" }, body: { en: "Understand the prototype before any future participation model exists.", zh: "在未来参与模式出现前，先理解当前原型。" } }],
  "company:brand": [{ href: "/company/philosophy", label: { en: "Brand philosophy", zh: "品牌哲学" }, body: { en: "Connect the visual language to the system posture.", zh: "把视觉语言与系统姿态联系起来。" } }],
};

export function getDetailRelations(section: DetailSection, slug: string) {
  return relations[`${section}:${slug}`] ?? [];
}
