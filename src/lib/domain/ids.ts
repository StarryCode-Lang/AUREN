export const SERVICE_IDS = ["transit", "identity", "habitat", "logistics"] as const;
export type ServiceId = (typeof SERVICE_IDS)[number];

export const JOURNEY_STAGE_IDS = ["prepare", "depart", "transit", "arrive", "live"] as const;
export type JourneyStageId = (typeof JOURNEY_STAGE_IDS)[number];

export const NETWORK_NODE_IDS = [
  "earth-gateway",
  "transit-corridor",
  "l1-station",
  "lunar-orbit",
  "lunar-station-bravo",
  "roadmap",
  "shared-infrastructure",
] as const;
export type NetworkNodeId = (typeof NETWORK_NODE_IDS)[number];

export const SCENARIO_IDS = ["first-lunar-visit"] as const;
export type ScenarioId = (typeof SCENARIO_IDS)[number];

export const JOURNEY_TEMPLATE_IDS = ["first-lunar-visit"] as const;
export type JourneyTemplateId = (typeof JOURNEY_TEMPLATE_IDS)[number];

export const JOURNEY_ROUTE_IDS = ["earth-gateway-to-lunar-station-bravo"] as const;
export type JourneyRouteId = (typeof JOURNEY_ROUTE_IDS)[number];
