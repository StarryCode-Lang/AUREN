import type { NetworkNodeId, ServiceId } from "@/lib/domain/ids";
import type { LocalizedText } from "@/lib/domain/localized";

export type DetailSection = "explore" | "network" | "company";

export type DetailNext = {
  href: string;
  label: LocalizedText;
  body: LocalizedText;
};

export type ServiceNetworkDependency = Readonly<{
  nodeIds: readonly NetworkNodeId[];
  description: LocalizedText;
}>;

export type ServiceNetworkDependencyMap = Readonly<Record<ServiceId, ServiceNetworkDependency>>;

export const SERVICE_NETWORK_DEPENDENCIES: ServiceNetworkDependencyMap = {
  transit: {
    nodeIds: ["earth-gateway", "transit-corridor", "lunar-orbit"],
    description: {
      en: "Earth Gateway → Transit Corridor → Lunar Orbit",
      zh: "地球门户 → 地月运输走廊 → 月球轨道",
    },
  },
  identity: {
    nodeIds: ["earth-gateway", "transit-corridor", "l1-station", "lunar-orbit", "lunar-station-bravo"],
    description: {
      en: "Every access and responsibility handover",
      zh: "贯穿每一次通行与责任交接",
    },
  },
  habitat: {
    nodeIds: ["lunar-station-bravo", "shared-infrastructure"],
    description: {
      en: "Lunar Station Bravo + shared infrastructure",
      zh: "月球 Bravo 站 + 共享基础设施",
    },
  },
  logistics: {
    nodeIds: ["transit-corridor", "lunar-station-bravo"],
    description: {
      en: "Transit Corridor → Lunar Station Bravo",
      zh: "地月运输走廊 → 月球 Bravo 站",
    },
  },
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

// Detail pages advance inside their own section. Cross-section context remains
// available from the primary navigation, but is not presented as a circular CTA.
const nextByDetail: Record<string, DetailNext> = {
  "explore:earth-gateway": {
    href: "/explore/lunar-transit",
    label: { en: "Next scene: Lunar Transit", zh: "下一场景：地月运输" },
    body: { en: "Continue from departure into the passenger-facing transit environment.", zh: "从出发继续进入面向乘客的运输环境。" },
  },
  "explore:lunar-transit": {
    href: "/explore/lunar-station",
    label: { en: "Next scene: Lunar Arrival", zh: "下一场景：月球抵达" },
    body: { en: "Follow the experience from passage into local orientation.", zh: "沿体验顺序从航行进入本地导向。" },
  },
  "explore:lunar-station": {
    href: "/explore/habitat-life",
    label: { en: "Next scene: Habitat Life", zh: "下一场景：月球生活" },
    body: { en: "Continue from arrival into the rhythms of ordinary daily life.", zh: "从抵达继续进入日常生活的节奏。" },
  },
  "explore:habitat-life": {
    href: "/explore/vehicles",
    label: { en: "Next scene: Lunar Mobility", zh: "下一场景：月面移动" },
    body: { en: "See how people, supplies, and equipment move beyond the habitat.", zh: "了解人员、物资与设备如何离开居住空间继续移动。" },
  },
  "explore:vehicles": {
    href: "/explore/future-destinations",
    label: { en: "Complete Explore: Future Boundary", zh: "完成探索：未来边界" },
    body: { en: "End the experience sequence by clarifying what Lunar System 1.0 deliberately leaves out.", zh: "以月球系统 1.0 主动排除的内容结束体验序列。" },
  },
  "explore:future-destinations": {
    href: "/explore",
    label: { en: "Explore complete", zh: "探索浏览完成" },
    body: { en: "Return to the Explore index to choose records or another scene.", zh: "返回探索目录，选择档案、任务或其他场景。" },
  },
  "network:earth-gateway": {
    href: "/network/transit-corridor",
    label: { en: "Next node: Transit Corridor", zh: "下一节点：运输走廊" },
    body: { en: "Follow the first responsibility handover away from Earth.", zh: "继续查看离开地球后的第一处责任交接。" },
  },
  "network:transit-corridor": {
    href: "/network/l1-station",
    label: { en: "Next node: Earth–Moon L1", zh: "下一节点：地月 L1" },
    body: { en: "Continue through the conceptual coordination chain.", zh: "沿概念协调链继续。" },
  },
  "network:l1-station": {
    href: "/network/lunar-orbit",
    label: { en: "Next node: Lunar Orbit", zh: "下一节点：月球轨道" },
    body: { en: "Continue to the orbital handover layer.", zh: "继续进入轨道交接层。" },
  },
  "network:lunar-orbit": {
    href: "/network/lunar-station-bravo",
    label: { en: "Next node: Lunar Arrival", zh: "下一节点：月球抵达" },
    body: { en: "Move from orbital coordination to the conceptual surface handover.", zh: "从轨道协调进入概念月面交接。" },
  },
  "network:lunar-station-bravo": {
    href: "/network/roadmap",
    label: { en: "Next node: Network Roadmap", zh: "下一节点：网络路线图" },
    body: { en: "See which lessons must remain intact before any expansion.", zh: "了解任何扩展之前必须保留哪些系统经验。" },
  },
  "network:roadmap": {
    href: "/network/infrastructure",
    label: { en: "Complete Network: Supporting Layers", zh: "完成网络：支撑层" },
    body: { en: "Finish with the shared layers that support every node.", zh: "最后查看支撑所有节点的共享基础层。" },
  },
  "company:mission": {
    href: "/company/philosophy",
    label: { en: "Next principle: Philosophy", zh: "下一原则：理念" },
    body: { en: "See how the mission becomes a design posture.", zh: "了解使命如何转化为设计姿态。" },
  },
  "company:philosophy": {
    href: "/company/governance",
    label: { en: "Next principle: Governance", zh: "下一原则：治理" },
    body: { en: "Move from posture to accountability and decision boundaries.", zh: "从系统姿态进入责任与决策边界。" },
  },
  "company:governance": {
    href: "/company/safety",
    label: { en: "Next principle: Safety", zh: "下一原则：安全" },
    body: { en: "Continue to the commitment that life safety precedes efficiency.", zh: "继续了解生命安全优先于效率的承诺。" },
  },
  "company:safety": {
    href: "/company/sustainability",
    label: { en: "Next principle: Sustainability", zh: "下一原则：可持续" },
    body: { en: "Extend safety thinking to resources, repair, and long-term impact.", zh: "把安全思考延伸到资源、维护与长期影响。" },
  },
  "company:sustainability": {
    href: "/company/standards",
    label: { en: "Next principle: Standards", zh: "下一原则：标准" },
    body: { en: "See how shared meanings can be reviewed and carried across systems.", zh: "了解共享含义如何接受审核并跨系统延续。" },
  },
  "company:standards": {
    href: "/company/careers",
    label: { en: "Next boundary: Participation", zh: "下一边界：参与" },
    body: { en: "Clarify what future participation could require without presenting active recruitment.", zh: "在不呈现现实招聘的前提下，说明未来参与可能需要什么。" },
  },
  "company:careers": {
    href: "/company/brand",
    label: { en: "Final principle: Brand System", zh: "最后一项：品牌系统" },
    body: { en: "Finish with the visual and verbal system that makes the posture visible.", zh: "最后了解使系统姿态可见的视觉与语言体系。" },
  },
  "company:brand": {
    href: "/company",
    label: { en: "Company review complete", zh: "公司原则浏览完成" },
    body: { en: "Return to the Company index to review any principle again.", zh: "返回公司目录，按需重新查看任一原则。" },
  },
};

export function getDetailNext(section: DetailSection, slug: string) {
  return nextByDetail[`${section}:${slug}`] ?? null;
}
