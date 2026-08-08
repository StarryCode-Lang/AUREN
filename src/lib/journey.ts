import type { LocalizedText } from "@/lib/content";

export type JourneyStageId = "prepare" | "depart" | "transit" | "arrive" | "live";

export type JourneyStage = {
  id: JourneyStageId;
  title: LocalizedText;
  summary: LocalizedText;
};

/**
 * Canonical public journey model. The homepage summary, Journey overview, and
 * any later service flow must keep these top-level stages in this order.
 * Identity, health, baggage, and access are substeps rather than competing
 * top-level journeys.
 */
export const JOURNEY_STAGES: readonly JourneyStage[] = [
  {
    id: "prepare",
    title: { en: "Prepare", zh: "准备" },
    summary: {
      en: "Understand requirements, identity, health guidance, documents, and the decisions that remain yours.",
      zh: "理解要求、身份、健康指导、文件，以及仍由你决定的事项。",
    },
  },
  {
    id: "depart",
    title: { en: "Depart", zh: "出发" },
    summary: {
      en: "Move through the Earth gateway with clear wayfinding, baggage context, access, and responsibility handovers.",
      zh: "在地球门户中获得清晰导向、行李说明、通行信息与责任交接。",
    },
  },
  {
    id: "transit",
    title: { en: "Transit", zh: "运输" },
    summary: {
      en: "Follow route context, safety guidance, system limits, and the next meaningful event during passage.",
      zh: "在航行中持续理解路线背景、安全指导、系统边界与下一个关键事件。",
    },
  },
  {
    id: "arrive",
    title: { en: "Arrive", zh: "抵达" },
    summary: {
      en: "Transfer from vehicle status to local orientation, access, support, and lunar-surface mobility.",
      zh: "从运载器状态平稳转入本地导向、通行、支持与月面移动。",
    },
  },
  {
    id: "live",
    title: { en: "Live", zh: "居住" },
    summary: {
      en: "Understand how habitat, care, food, work, communication, and logistics could form one daily system.",
      zh: "理解居住、照护、食物、工作、通信与物流如何形成一套日常系统。",
    },
  },
];
