import type { Lang } from "@/lib/i18n";

export type LocalizedText = { en: string; zh: string };
export type ContentStatus =
  | "ARCHIVED"
  | "CONFIRMED"
  | "ONGOING"
  | "PLANNED"
  | "PROPOSED"
  | "CONCEPTUAL"
  | "SIMULATED"
  | "ESTIMATED";

export type DisplayStatus = ContentStatus | "EDITORIAL" | "SOURCED RECORD";

const STATUS_LABELS: Record<DisplayStatus, LocalizedText> = {
  ARCHIVED: { en: "ARCHIVED", zh: "已归档" },
  CONFIRMED: { en: "CONFIRMED", zh: "已确认" },
  ONGOING: { en: "ONGOING", zh: "进行中" },
  PLANNED: { en: "PLANNED", zh: "计划" },
  PROPOSED: { en: "PROPOSED", zh: "提议" },
  CONCEPTUAL: { en: "CONCEPTUAL", zh: "概念" },
  SIMULATED: { en: "SIMULATED", zh: "模拟" },
  ESTIMATED: { en: "ESTIMATED", zh: "估算" },
  EDITORIAL: { en: "EDITORIAL", zh: "编辑内容" },
  "SOURCED RECORD": { en: "SOURCED RECORD", zh: "有来源记录" },
};

export type ContentSource = {
  label: string;
  url: string;
};

export type BaseRecord = {
  slug: string;
  title: LocalizedText;
  status: ContentStatus;
  secondaryStatus?: ContentStatus;
  organization: LocalizedText;
  target: LocalizedText;
  type: LocalizedText;
  period: LocalizedText;
  summary: LocalizedText;
  impact: LocalizedText;
  milestones: LocalizedText[];
  sources: ContentSource[];
  reviewedAt: string;
};

export type ArchiveRecord = BaseRecord & {
  status: "ARCHIVED";
};

export type MissionRecord = BaseRecord & {
  latestUpdate: LocalizedText;
  nextMilestone: LocalizedText;
  updatedAt: string;
  confidenceStatus: ContentStatus;
};

export type RecordEntry = ArchiveRecord | MissionRecord;

export type JournalEntry = {
  slug: string;
  title: LocalizedText;
  category: LocalizedText;
  summary: LocalizedText;
  publishedAt: string;
  reviewedAt: string;
  sources: ContentSource[];
};

export function localize(value: LocalizedText, lang: Lang) {
  return value[lang];
}

export function localizeStatus(status: DisplayStatus, lang: Lang) {
  return STATUS_LABELS[status][lang];
}

export const archiveRecords: ArchiveRecord[] = [
  {
    slug: "apollo-11",
    title: { en: "Apollo 11", zh: "阿波罗 11 号" },
    status: "ARCHIVED",
    organization: { en: "NASA", zh: "美国国家航空航天局（NASA）" },
    target: { en: "Earth’s Moon", zh: "月球" },
    type: { en: "Crewed lunar landing", zh: "载人月球着陆" },
    period: { en: "16–24 July 1969", zh: "1969 年 7 月 16–24 日" },
    summary: {
      en: "The first mission to land people on the Moon and return them safely to Earth.",
      zh: "首次将人类送上月球表面并安全返回地球的任务。",
    },
    impact: {
      en: "Apollo 11 established a durable record of crewed lunar operations, sample return, surface science, and Earth–Moon mission coordination.",
      zh: "阿波罗 11 号留下了载人月面活动、样品返回、表面科学与地月任务协同的完整历史记录。",
    },
    milestones: [
      { en: "Launch from Kennedy Space Center", zh: "从肯尼迪航天中心发射" },
      { en: "Lunar module Eagle landed in Mare Tranquillitatis", zh: "“鹰”号登月舱着陆静海" },
      { en: "Crewed surface activity and sample collection", zh: "完成载人月面活动与样品采集" },
      { en: "Safe Pacific splashdown", zh: "在太平洋安全溅落" },
    ],
    sources: [{ label: "NASA — Apollo 11", url: "https://www.nasa.gov/mission/apollo-11/" }],
    reviewedAt: "2026-07-28",
  },
  {
    slug: "change-4",
    title: { en: "Chang’e 4", zh: "嫦娥四号" },
    status: "ARCHIVED",
    organization: { en: "China National Space Administration", zh: "中国国家航天局" },
    target: { en: "Lunar far side", zh: "月球背面" },
    type: { en: "Lander and rover exploration", zh: "着陆器与巡视器探测" },
    period: { en: "Launched 2018; landed 3 January 2019", zh: "2018 年发射；2019 年 1 月 3 日着陆" },
    summary: {
      en: "The first soft landing and surface exploration mission on the far side of the Moon.",
      zh: "人类首次在月球背面实施软着陆与巡视探测的任务。",
    },
    impact: {
      en: "The mission demonstrated relay-supported operations beyond direct Earth visibility and returned scientific observations from the lunar far side.",
      zh: "任务验证了地球不可直视区域的中继通信运行，并获取月球背面科学探测数据。",
    },
    milestones: [
      { en: "Queqiao relay link established", zh: "建立“鹊桥”中继通信链路" },
      { en: "Soft landing in the South Pole–Aitken basin region", zh: "在南极—艾特肯盆地区域软着陆" },
      { en: "Yutu-2 rover deployed", zh: "玉兔二号巡视器驶离着陆器" },
      { en: "Engineering objectives confirmed complete", zh: "工程既定目标确认完成" },
    ],
    sources: [{
      label: "CNSA — Chang’e 4 mission success",
      url: "https://www.cnsa.gov.cn/n6758823/n6758844/n6760026/n6760027/c6805178/content.html",
    }],
    reviewedAt: "2026-07-28",
  },
  {
    slug: "chandrayaan-3",
    title: { en: "Chandrayaan-3", zh: "月船三号" },
    status: "ARCHIVED",
    organization: { en: "Indian Space Research Organisation", zh: "印度空间研究组织（ISRO）" },
    target: { en: "Lunar south-polar region", zh: "月球南极区域" },
    type: { en: "Lander and rover technology demonstration", zh: "着陆器与巡视器技术验证" },
    period: { en: "14 July–23 August 2023 primary landing phase", zh: "2023 年 7 月 14 日至 8 月 23 日主要着陆阶段" },
    summary: {
      en: "A mission demonstrating safe soft landing, rover mobility, and in-situ science on the lunar surface.",
      zh: "验证月面安全软着陆、巡视器移动与就位科学探测能力的任务。",
    },
    impact: {
      en: "Chandrayaan-3 expanded demonstrated access to the Moon’s southern high latitudes and returned local thermal, seismic, plasma, and compositional measurements.",
      zh: "月船三号扩展了人类对月球南部高纬区域的到达能力，并开展局部热学、地震、等离子体和成分测量。",
    },
    milestones: [
      { en: "Launch aboard LVM3", zh: "由 LVM3 运载火箭发射" },
      { en: "Propulsion module delivered the lander to lunar orbit", zh: "推进舱将着陆器送入月球轨道" },
      { en: "Vikram achieved a soft landing", zh: "“维克拉姆”号实现软着陆" },
      { en: "Pragyan rover conducted in-situ observations", zh: "“普拉吉安”号巡视器开展就位探测" },
    ],
    sources: [{ label: "ISRO — Chandrayaan-3", url: "https://www.isro.gov.in/ISRO_EN/Chandrayaan3_New.html" }],
    reviewedAt: "2026-07-28",
  },
];

export const missionRecords: MissionRecord[] = [
  {
    slug: "lunar-reconnaissance-orbiter",
    title: { en: "Lunar Reconnaissance Orbiter", zh: "月球勘测轨道飞行器" },
    status: "ONGOING",
    organization: { en: "NASA", zh: "美国国家航空航天局（NASA）" },
    target: { en: "Earth’s Moon", zh: "月球" },
    type: { en: "Lunar orbiter", zh: "月球轨道器" },
    period: { en: "Active mission; launched 18 June 2009", zh: "进行中；2009 年 6 月 18 日发射" },
    summary: {
      en: "An active lunar orbiter mapping the Moon and measuring its surface, temperature, composition, and radiation environment.",
      zh: "持续绘制月面并测量其温度、成分与辐射环境的在轨月球探测任务。",
    },
    impact: {
      en: "LRO data supports lunar science, landing-site assessment, resource studies, and planning for robotic and crewed missions.",
      zh: "LRO 数据支持月球科学、着陆区评估、资源研究以及机器人与载人任务规划。",
    },
    milestones: [
      { en: "Global and polar mapping continues", zh: "持续开展全球与极区制图" },
      { en: "Landing sites and surface changes documented", zh: "记录着陆区与月表变化" },
      { en: "South-pole illumination and resource data maintained", zh: "持续积累南极光照与资源数据" },
    ],
    latestUpdate: {
      en: "NASA continues to list LRO as an active mission and describes ongoing lunar mapping and environmental measurement.",
      zh: "NASA 仍将 LRO 列为进行中任务，并说明其持续开展月面制图与环境测量。",
    },
    nextMilestone: {
      en: "Continue orbital observations and publication of lunar science and landing-context data.",
      zh: "继续开展轨道观测，并发布月球科学与着陆环境数据。",
    },
    updatedAt: "2026-08-08",
    confidenceStatus: "CONFIRMED",
    sources: [{ label: "NASA Science — LRO", url: "https://science.nasa.gov/mission/lro/" }],
    reviewedAt: "2026-08-08",
  },
  {
    slug: "change-7",
    title: { en: "Chang’e 7", zh: "嫦娥七号" },
    status: "PLANNED",
    secondaryStatus: "ESTIMATED",
    organization: { en: "China National Space Administration", zh: "中国国家航天局" },
    target: { en: "Lunar south pole", zh: "月球南极" },
    type: { en: "Orbiter, lander, rover, and hopping probe", zh: "轨道器、着陆器、巡视器与飞跃器综合探测" },
    period: { en: "Estimated launch opportunity: second half of 2026", zh: "预计发射窗口：2026 年下半年" },
    summary: {
      en: "A planned multi-element mission for environmental and resource investigation near the lunar south pole.",
      zh: "面向月球南极环境与资源勘查的多探测器综合任务。",
    },
    impact: {
      en: "The mission is intended to investigate south-polar terrain, volatiles, and permanently shadowed regions while advancing international scientific cooperation.",
      zh: "任务计划研究南极地形、挥发分与永久阴影区，并开展国际科学合作。",
    },
    milestones: [
      { en: "Spacecraft delivered to Wenchang launch site", zh: "探测器已运抵文昌航天发射场" },
      { en: "Long March 5 Y14 launch vehicle delivered on 13 July 2026", zh: "长征五号遥十四运载火箭于 2026 年 7 月 13 日运抵文昌" },
      { en: "Launch-site assembly and testing are in progress", zh: "正在开展发射场区总装和测试" },
      { en: "Launch remains subject to readiness confirmation", zh: "实际发射仍以官方准备状态确认为准" },
    ],
    latestUpdate: {
      en: "The launch vehicle and spacecraft are at Wenchang for launch-site assembly and testing.",
      zh: "运载火箭与探测器已在文昌开展发射场区总装和测试。",
    },
    nextMilestone: {
      en: "Complete launch-site testing and await an officially confirmed launch date.",
      zh: "完成发射场区测试，并等待官方确认具体发射时间。",
    },
    updatedAt: "2026-07-13",
    confidenceStatus: "CONFIRMED",
    sources: [{
      label: "CNSA — Chang’e 7 launch vehicle arrives at Wenchang",
      url: "https://www.cnsa.gov.cn/n6758823/n6758838/c10762022/content.html",
    }],
    reviewedAt: "2026-08-08",
  },
  {
    slug: "lumio",
    title: { en: "LUMIO", zh: "LUMIO 月球撞击观测任务" },
    status: "ONGOING",
    secondaryStatus: "ESTIMATED",
    organization: { en: "European Space Agency and partners", zh: "欧洲航天局及合作团队" },
    target: { en: "Earth–Moon L2 region and lunar far side", zh: "地月 L2 区域与月球背面" },
    type: { en: "CubeSat technology demonstration", zh: "立方星技术验证任务" },
    period: { en: "Phase C development; potential launch in 2028", zh: "C 阶段研制中；潜在发射时间为 2028 年" },
    summary: {
      en: "A CubeSat mission in development to observe meteoroid impact flashes on the lunar far side.",
      zh: "正在研制的立方星任务，计划观测月球背面的流星体撞击闪光。",
    },
    impact: {
      en: "LUMIO is designed to improve knowledge of the meteoroid environment and demonstrate operations around the Earth–Moon L2 region.",
      zh: "LUMIO 旨在改进对流星体环境的认识，并验证地月 L2 区域运行能力。",
    },
    milestones: [
      { en: "Phase C officially started in March 2026", zh: "2026 年 3 月正式进入 C 阶段" },
      { en: "Detailed design and implementation underway", zh: "正在开展详细设计与工程实现" },
      { en: "Launch timing remains estimated, not confirmed", zh: "发射时间仍属估算，尚未确认" },
    ],
    latestUpdate: {
      en: "ESA reports that Phase C began in March 2026, with detailed design and implementation underway.",
      zh: "ESA 表示 LUMIO 于 2026 年 3 月进入 C 阶段，详细设计与工程实现正在进行。",
    },
    nextMilestone: {
      en: "Complete Phase C design work; the potential 2028 launch remains estimated.",
      zh: "完成 C 阶段设计工作；潜在的 2028 年发射时间仍属估算。",
    },
    updatedAt: "2026-03-27",
    confidenceStatus: "CONFIRMED",
    sources: [{
      label: "ESA — LUMIO Phase C",
      url: "https://www.esa.int/Enabling_Support/Space_Engineering_Technology/Shaping_the_Future/A_leap_forward_for_Lumio_Phase_C_officially_launched",
    }],
    reviewedAt: "2026-07-29",
  },
];

export const journalEntries: JournalEntry[] = [
  {
    slug: "shared-interfaces",
    title: { en: "Why Lunar Infrastructure Begins With Shared Interfaces", zh: "共享接口为何是地月基础设施的起点" },
    category: { en: "Engineering", zh: "工程" },
    summary: {
      en: "AUREN’s case for coordinating essential interfaces while preserving institutional and technical diversity.",
      zh: "AUREN 关于统一关键接口、同时保留机构与技术多样性的基本主张。",
    },
    publishedAt: "2026-07-28",
    reviewedAt: "2026-07-28",
    sources: [],
  },
  {
    slug: "maps-to-corridors",
    title: { en: "From Lunar Maps to Continuous Corridors", zh: "从月面地图到连续路径" },
    category: { en: "Research", zh: "研究" },
    summary: {
      en: "How verified observations become navigation context, landing decisions, and understandable human journeys.",
      zh: "经过验证的观测如何转化为导航背景、着陆决策与可理解的人类旅程。",
    },
    publishedAt: "2026-07-28",
    reviewedAt: "2026-07-28",
    sources: [{ label: "NASA Science — LRO", url: "https://science.nasa.gov/mission/lro/" }],
  },
  {
    slug: "describing-concept-services",
    title: { en: "How to Describe a Service That Does Not Yet Operate", zh: "如何描述一项尚未投入运营的服务" },
    category: { en: "System Updates", zh: "系统更新" },
    summary: {
      en: "A practical boundary between confirmed facts, official plans, estimates, simulations, and future service concepts.",
      zh: "在已确认事实、正式计划、估算、模拟与未来服务概念之间建立清晰边界。",
    },
    publishedAt: "2026-07-28",
    reviewedAt: "2026-07-28",
    sources: [],
  },
];

export function getArchiveRecord(slug: string) {
  return archiveRecords.find((record) => record.slug === slug);
}

export function getMissionRecord(slug: string) {
  return missionRecords.find((record) => record.slug === slug);
}

export function getJournalEntry(slug: string) {
  return journalEntries.find((entry) => entry.slug === slug);
}
