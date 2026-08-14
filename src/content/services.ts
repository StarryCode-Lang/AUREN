import type { ContentStatus } from "@/content/records";
import type { ServiceId } from "@/lib/domain/ids";
import type { LocalizedText } from "@/lib/domain/localized";

export type ServicePage = {
  slug: ServiceId;
  eyebrow: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  need: LocalizedText;
  status: ContentStatus;
  image: { src: string; nightSrc?: string; alt: LocalizedText };
  stages: { title: LocalizedText; body: LocalizedText }[];
  boundary: LocalizedText;
  next: { href: string; label: LocalizedText; body: LocalizedText };
};

export const servicePages: ServicePage[] = [
  {
    slug: "transit",
    eyebrow: { en: "SERVICE CONCEPT / TRANSIT", zh: "服务概念 / 运输" },
    title: { en: "Understand the whole passage, not just the flight", zh: "理解完整通行，而不只是飞行" },
    summary: { en: "A simulated service blueprint connecting preparation, departure, passage, arrival, and local handover.", zh: "一份连接准备、出发、航行、抵达与本地交接的模拟服务蓝图。" },
    need: { en: "I need to know what happens before, during, and after an Earth–Moon journey.", zh: "我需要知道地月旅程之前、途中与抵达后分别会发生什么。" },
    status: "SIMULATED",
    image: { src: "/assets/transit-spacecraft-day.webp", nightSrc: "/assets/transit-spacecraft.webp", alt: { en: "AUREN lunar transit spacecraft concept", zh: "AUREN 地月运输飞行器概念" } },
    stages: [
      { title: { en: "Prepare", zh: "准备" }, body: { en: "Combine route requirements, access, baggage, health guidance, and departure context without pretending to confirm eligibility.", zh: "整合路线要求、通行、行李、健康指导与出发背景，但不伪装成资格确认。" } },
      { title: { en: "Passage", zh: "通行" }, body: { en: "Keep route meaning, safety guidance, and handover responsibility understandable throughout transit.", zh: "在运输过程中持续说明路线含义、安全指导与交接责任。" } },
      { title: { en: "Arrive", zh: "抵达" }, body: { en: "Transfer the traveler from transit context to local orientation, access, habitat, and support.", zh: "将旅客从运输背景平稳交接至本地导向、通行、居住与支持服务。" } },
    ],
    boundary: { en: "No schedules, seats, fares, reservations, or transport operations are offered in V1.", zh: "V1 不提供班次、座位、票价、预订或真实运输运营。" },
    next: { href: "/services/identity", label: { en: "Next service: Identity", zh: "下一项服务：身份" }, body: { en: "Continue from passage into the permission layer that keeps access understandable and controlled.", zh: "从通行继续了解让准入保持清晰且可控的权限层。" } },
  },
  {
    slug: "identity",
    eyebrow: { en: "SERVICE CONCEPT / IDENTITY", zh: "服务概念 / 身份" },
    title: { en: "Carry permission without surrendering control", zh: "携带通行权限，而不交出控制权" },
    summary: { en: "A conceptual consent and credential layer for moving between organizations and environments.", zh: "面向跨机构与跨环境移动的概念授权与凭证层。" },
    need: { en: "I need each checkpoint to know only what is necessary, while I retain visibility and control.", zh: "我需要每个检查点只获得必要信息，同时自己保有知情权与控制权。" },
    status: "CONCEPTUAL",
    image: { src: "/assets/identity-passport.webp", alt: { en: "AUREN identity and passage document concept", zh: "AUREN 身份与通行文件概念" } },
    stages: [
      { title: { en: "Declare", zh: "说明" }, body: { en: "Explain what information is requested, by whom, for what purpose, and for how long.", zh: "说明由谁、出于何种目的、在多长时间内请求哪些信息。" } },
      { title: { en: "Consent", zh: "授权" }, body: { en: "Separate ordinary access from emergency exceptions and keep user choices reviewable.", zh: "将日常通行与紧急例外分开，并让用户选择可复核。" } },
      { title: { en: "Handover", zh: "交接" }, body: { en: "Transfer only the minimum verified meaning needed for the next service or location.", zh: "只向下一项服务或地点传递最少且已验证的必要含义。" } },
    ],
    boundary: { en: "AUREN does not issue valid identity documents, verify people, or store personal data in V1.", zh: "AUREN 在 V1 中不签发有效证件、不核验人员，也不存储个人数据。" },
    next: { href: "/services/habitat", label: { en: "Next service: Habitat", zh: "下一项服务：居住" }, body: { en: "Continue from permission into the systems that support daily life beyond Earth.", zh: "从通行权限继续了解支持地外日常生活的系统。" } },
  },
  {
    slug: "habitat",
    eyebrow: { en: "SERVICE CONCEPT / HABITAT", zh: "服务概念 / 居住" },
    title: { en: "Support ordinary life in an extraordinary place", zh: "在非凡环境中支持日常生活" },
    summary: { en: "A conceptual public-service layer for long-duration living, health, food, work, learning, and maintenance.", zh: "面向长期居住、健康、食物、工作、学习与维护的概念公共服务层。" },
    need: { en: "I need daily life to remain legible, repairable, and dignified beyond Earth.", zh: "我需要地外日常生活保持清晰、可维护且有尊严。" },
    status: "CONCEPTUAL",
    image: { src: "/assets/lunar-habitat-residential-module-v2.webp", alt: { en: "AUREN lunar residential habitat concept", zh: "AUREN 月球居住模块概念" } },
    stages: [
      { title: { en: "Settle", zh: "安顿" }, body: { en: "Connect arrival orientation, local access, personal space, and essential support without treating a habitat as a hotel.", zh: "连接抵达导向、本地通行、个人空间与必要支持，不把居住舱想象成酒店。" } },
      { title: { en: "Live", zh: "生活" }, body: { en: "Organize food, rest, communication, work, learning, exercise, and care as one daily system.", zh: "将食物、休息、通信、工作、学习、运动与照护组织为一套日常系统。" } },
      { title: { en: "Maintain", zh: "维护" }, body: { en: "Make resource limits, repairs, environmental changes, and emergency actions visible before they become crises.", zh: "在问题演变为危机前，让资源限制、维修、环境变化与应急行动清晰可见。" } },
    ],
    boundary: { en: "V1 does not provide housing, medical care, food services, or real habitat operations.", zh: "V1 不提供住房、医疗、餐饮或真实居住设施运营。" },
    next: { href: "/services/logistics", label: { en: "Next service: Logistics", zh: "下一项服务：物流" }, body: { en: "Continue from daily life to the meaning carried with supplies and equipment.", zh: "从日常生活继续了解物资与设备在流转中需要保留的含义。" } },
  },
  {
    slug: "logistics",
    eyebrow: { en: "SERVICE CONCEPT / LOGISTICS", zh: "服务概念 / 物流" },
    title: { en: "Keep every handover attached to meaning", zh: "让每一次交接都保留完整含义" },
    summary: { en: "A conceptual cargo and supply service connecting manifests, transfer conditions, receipt, and surface distribution.", zh: "连接清单、转运条件、签收与月面配送的概念货运与供应服务。" },
    need: { en: "I need equipment and supplies to arrive with their condition, priority, and responsibility intact.", zh: "我需要设备与物资抵达时，状态、优先级与责任仍然完整。" },
    status: "CONCEPTUAL",
    image: { src: "/assets/lunar-logistics-transfer-bay-v2.webp", alt: { en: "Conceptual lunar logistics transfer bay", zh: "概念月球物流转运区" } },
    stages: [
      { title: { en: "Describe", zh: "描述" }, body: { en: "Create a shared cargo meaning: contents, handling constraints, dependencies, destination, and accountable owner.", zh: "建立共享货运含义：内容、操作约束、依赖、目的地与责任主体。" } },
      { title: { en: "Transfer", zh: "转运" }, body: { en: "Preserve condition and responsibility as cargo moves across vehicles, stations, and organizations.", zh: "货物跨运载器、站点与机构移动时，持续保留状态与责任。" } },
      { title: { en: "Receive", zh: "接收" }, body: { en: "Confirm delivery, exceptions, storage needs, and the final surface-distribution step.", zh: "确认交付、异常、存储需求与最终月面配送步骤。" } },
    ],
    boundary: { en: "V1 does not accept cargo, quote prices, track real shipments, or operate a supply chain.", zh: "V1 不接收货物、不报价、不追踪真实货运，也不运营供应链。" },
    next: { href: "/network", label: { en: "Services complete: Understand the Network", zh: "服务浏览完成：理解网络" }, body: { en: "After the user-facing services, continue to the nodes and interfaces that connect them.", zh: "完成面向用户的服务后，继续了解连接这些服务的节点与接口。" } },
  },
];

export function getServicePage(slug: ServicePage["slug"]) {
  return servicePages.find((page) => page.slug === slug)!;
}
