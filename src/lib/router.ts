import { t, type Lang } from "@/lib/i18n";

export type Intent =
  | "travel"
  | "explore"
  | "research"
  | "cargo"
  | "habitat"
  | "professional"
  | "archive"
  | "missions"
  | "unknown";

export type Route = {
  intent: Intent;
  steps: { label: string; href: string }[];
  estimatedTime: string;
};

const KEYWORDS: Record<Exclude<Intent, "unknown">, string[]> = {
  travel: ["travel", "trip", "go", "moon", "fly", "transit", "book", "flight", "去", "月球", "飞", "旅行", "预订", "运输"],
  explore: ["explore", "see", "look", "discover", "look around", "了解", "看", "看月球", "探索", "看网络"],
  research: ["research", "study", "lab", "experiment", "data", "科研", "研究", "实验", "数据"],
  cargo: ["cargo", "ship", "supply", "equipment", "logistics", "货运", "运输设备", "物流", "物资", "设备"],
  habitat: ["live", "stay", "residence", "home", "house", "apartment", "居住", "住", "长期", "家", "房子"],
  professional: ["pro", "professional", "work", "ops", "system", "infrastructure", "expert", "专业", "工作", "运营", "系统", "专业入口"],
  archive: ["archive", "history", "past", "record", "explore archive", "档案", "历史", "过去", "记录"],
  missions: ["mission", "apollo", "artemis", "luna", "history", "任务", "阿波罗", "阿尔忒弥斯"],
};

const ROUTE_MAP: Record<
  Intent,
  { steps: { labelKey: string; href: string }[]; timeKey: string }
> = {
  travel: {
    steps: [
      { labelKey: "route.travel.1", href: "/transit" },
      { labelKey: "route.travel.2", href: "/about" },
    ],
    timeKey: "route.travel.time",
  },
  explore: {
    steps: [
      { labelKey: "route.explore.1", href: "/" },
      { labelKey: "route.explore.2", href: "/network" },
    ],
    timeKey: "route.explore.time",
  },
  research: {
    steps: [
      { labelKey: "route.research.1", href: "/infrastructure" },
      { labelKey: "route.research.2", href: "/journal" },
    ],
    timeKey: "route.research.time",
  },
  cargo: {
    steps: [
      { labelKey: "route.cargo.1", href: "/transit" },
      { labelKey: "route.cargo.2", href: "/network" },
    ],
    timeKey: "route.cargo.time",
  },
  habitat: {
    steps: [
      { labelKey: "route.habitat.1", href: "/habitat" },
      { labelKey: "route.habitat.2", href: "/about" },
    ],
    timeKey: "route.habitat.time",
  },
  professional: {
    steps: [
      { labelKey: "route.professional.1", href: "/infrastructure" },
      { labelKey: "route.professional.2", href: "/network" },
    ],
    timeKey: "route.professional.time",
  },
  archive: {
    steps: [
      { labelKey: "route.archive.1", href: "/journal" },
      { labelKey: "route.archive.2", href: "/about" },
    ],
    timeKey: "route.archive.time",
  },
  missions: {
    steps: [
      { labelKey: "route.missions.1", href: "/journal" },
      { labelKey: "route.missions.2", href: "/network" },
    ],
    timeKey: "route.missions.time",
  },
  unknown: {
    steps: [
      { labelKey: "route.unknown.1", href: "/" },
      { labelKey: "route.unknown.2", href: "/network" },
      { labelKey: "route.unknown.3", href: "/journal" },
    ],
    timeKey: "route.unknown.time",
  },
};

export function matchIntent(input: string): Intent {
  const lower = input.toLowerCase();
  for (const [intent, words] of Object.entries(KEYWORDS)) {
    if (words.some((w) => lower.includes(w.toLowerCase()))) return intent as Intent;
  }
  return "unknown";
}

export function buildRoute(intent: Intent, lang: Lang): Route {
  const mapping = ROUTE_MAP[intent] ?? ROUTE_MAP.unknown;
  return {
    intent,
    steps: mapping.steps.map((s) => ({
      label: t(lang, s.labelKey),
      href: s.href,
    })),
    estimatedTime: t(lang, mapping.timeKey),
  };
}
