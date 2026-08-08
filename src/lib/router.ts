import { t, type Lang } from "@/lib/i18n";
import { SITE_ROUTES } from "@/lib/site-map";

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
  archive: ["archive", "history", "past", "record", "exploration archive", "apollo", "档案", "历史", "过去", "记录", "阿波罗"],
  missions: ["mission", "active mission", "current mission", "latest mission", "launch", "artemis", "luna", "当前任务", "正在进行", "最新任务", "发射", "任务进度", "阿尔忒弥斯"],
};

const LOW_SIGNAL_KEYWORDS = new Set([
  "go",
  "moon",
  "去",
  "月球",
  "see",
  "look",
  "看",
  "system",
  "系统",
  "history",
]);

function includesKeyword(input: string, keyword: string) {
  const normalizedKeyword = keyword.toLowerCase();
  const isEnglishWord = /^[a-z]+$/i.test(normalizedKeyword);
  if (!isEnglishWord) return input.includes(normalizedKeyword);
  return new RegExp(`\\b${normalizedKeyword}\\b`, "i").test(input);
}

const ROUTE_MAP: Record<
  Intent,
  { steps: { labelKey: string; href: string }[]; timeKey: string }
> = {
  travel: {
    steps: [
      { labelKey: "route.travel.1", href: SITE_ROUTES.journey },
    ],
    timeKey: "route.travel.time",
  },
  explore: {
    steps: [
      { labelKey: "route.explore.1", href: SITE_ROUTES.explore },
      { labelKey: "route.explore.2", href: "/explore/earth-gateway" },
      { labelKey: "route.explore.3", href: "/explore/lunar-transit" },
      { labelKey: "route.explore.4", href: "/explore/habitat-life" },
    ],
    timeKey: "route.explore.time",
  },
  research: {
    steps: [
      { labelKey: "route.research.1", href: SITE_ROUTES.missions },
      { labelKey: "route.research.2", href: SITE_ROUTES.networkInfrastructure },
      { labelKey: "route.research.3", href: "/journal/maps-to-corridors" },
    ],
    timeKey: "route.research.time",
  },
  cargo: {
    steps: [
      { labelKey: "route.cargo.1", href: SITE_ROUTES.logistics },
      { labelKey: "route.cargo.2", href: "/network/transit-corridor" },
      { labelKey: "route.cargo.3", href: SITE_ROUTES.network },
    ],
    timeKey: "route.cargo.time",
  },
  habitat: {
    steps: [
      { labelKey: "route.habitat.2", href: "/explore/habitat-life" },
      { labelKey: "route.habitat.1", href: SITE_ROUTES.habitat },
      { labelKey: "route.habitat.3", href: "/company/safety" },
    ],
    timeKey: "route.habitat.time",
  },
  professional: {
    steps: [
      { labelKey: "route.professional.1", href: SITE_ROUTES.networkInfrastructure },
      { labelKey: "route.professional.2", href: "/company/standards" },
      { labelKey: "route.professional.3", href: "/journal/shared-interfaces" },
    ],
    timeKey: "route.professional.time",
  },
  archive: {
    steps: [
      { labelKey: "route.archive.1", href: SITE_ROUTES.archive },
      { labelKey: "route.archive.2", href: SITE_ROUTES.journal },
    ],
    timeKey: "route.archive.time",
  },
  missions: {
    steps: [
      { labelKey: "route.missions.1", href: SITE_ROUTES.missions },
      { labelKey: "route.missions.2", href: "/network/lunar-orbit" },
    ],
    timeKey: "route.missions.time",
  },
  unknown: {
    steps: [
      { labelKey: "route.unknown.1", href: SITE_ROUTES.journey },
      { labelKey: "route.unknown.2", href: SITE_ROUTES.explore },
      { labelKey: "route.unknown.3", href: SITE_ROUTES.missions },
      { labelKey: "route.unknown.4", href: SITE_ROUTES.logistics },
      { labelKey: "route.unknown.5", href: SITE_ROUTES.habitat },
      { labelKey: "route.unknown.6", href: SITE_ROUTES.networkInfrastructure },
    ],
    timeKey: "route.unknown.time",
  },
};

export function matchIntent(input: string): Intent {
  const lower = input.toLowerCase().replace(/[.,!?;:，。！？；：]/g, " ").replace(/\s+/g, " ").trim();
  const rankedIntents = Object.keys(KEYWORDS) as Exclude<Intent, "unknown">[];
  const scores = rankedIntents.map((intent) => ({
    intent,
    score: KEYWORDS[intent].reduce(
      (total, keyword) => {
        if (!includesKeyword(lower, keyword)) return total;
        // Specific phrases should outweigh shared nouns such as “月球” or
        // “运输”. This keeps “运输设备到月球” in the cargo route.
        if (LOW_SIGNAL_KEYWORDS.has(keyword.toLowerCase())) return total + 1;
        return total + (keyword.length >= 4 || keyword.includes(" ") ? 2 : 1);
      },
      0,
    ),
  }));
  const highestScore = Math.max(...scores.map(({ score }) => score));
  if (highestScore === 0) return "unknown";

  // A single shared noun such as “月球” cannot outweigh an explicit user goal
  // such as “探索”. The order only resolves genuine scoring ties.
  const tieBreakOrder: Intent[] = ["explore", "travel", "research", "cargo", "habitat", "professional", "archive", "missions"];
  for (const intent of tieBreakOrder) {
    if (scores.some((entry) => entry.intent === intent && entry.score === highestScore)) {
      return intent;
    }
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
