import { describe, expect, it } from "vitest";

import { JOURNEY_STAGES } from "@/content/journey";
import { SERVICE_NETWORK_DEPENDENCIES } from "@/content/relations";
import { networkPages } from "@/content/sections";
import { servicePages } from "@/content/services";
import {
  JOURNEY_ROUTE_IDS,
  JOURNEY_STAGE_IDS,
  NETWORK_NODE_IDS,
  SCENARIO_IDS,
  SERVICE_IDS,
} from "@/lib/domain/ids";
import {
  SIMULATED_NON_OPERATIONAL_TRUTH,
  TRUTH_PRESETS,
  TRUTH_DISPLAY_LABELS,
  TRUTH_DISPLAY_STATUS_VALUES,
  projectPrimaryTruthStatus,
  type TruthDescriptor,
} from "@/lib/domain/truth";
import {
  validateLocalizedText,
  validateServiceNetworkDependencies,
  validateStableIds,
  validateTruthDescriptor,
} from "@/lib/domain/validators";

describe("stable domain IDs", () => {
  it.each([
    ["services", SERVICE_IDS],
    ["journey stages", JOURNEY_STAGE_IDS],
    ["network nodes", NETWORK_NODE_IDS],
    ["scenarios", SCENARIO_IDS],
    ["journey routes", JOURNEY_ROUTE_IDS],
  ] as const)("keeps %s unique and lowercase kebab-case", (name, ids) => {
    expect(validateStableIds(ids, name)).toEqual([]);
  });

  it("rejects duplicate and display-derived IDs", () => {
    const issues = validateStableIds(["earth-gateway", "Earth Gateway", "earth-gateway"]);
    expect(issues.map((issue) => issue.message)).toEqual([
      "Stable IDs must use lowercase kebab-case.",
      "Duplicate stable ID: earth-gateway.",
    ]);
  });

  it("binds current content to the canonical service, stage, and network IDs", () => {
    expect(servicePages.map((service) => service.slug)).toEqual(SERVICE_IDS);
    expect(JOURNEY_STAGES.map((stage) => stage.id)).toEqual(JOURNEY_STAGE_IDS);
    expect(networkPages.map((node) => node.slug)).toEqual(
      NETWORK_NODE_IDS.filter((nodeId) => nodeId !== "shared-infrastructure"),
    );
  });
});

describe("orthogonal truth contract", () => {
  it("defines every primary UI label in English and Chinese", () => {
    for (const status of TRUTH_DISPLAY_STATUS_VALUES) {
      expect(validateLocalizedText(TRUTH_DISPLAY_LABELS[status], `labels.${status}`)).toEqual([]);
    }
  });

  it("projects simulated experience as the primary label", () => {
    expect(projectPrimaryTruthStatus(SIMULATED_NON_OPERATIONAL_TRUTH)).toBe("SIMULATED");
  });

  it("projects facts, plans, concepts, and simulations from the same orthogonal axes", () => {
    expect(Object.values(TRUTH_PRESETS).flatMap((truth) => validateTruthDescriptor(truth))).toEqual([]);
    expect({
      sourcedFact: projectPrimaryTruthStatus(TRUTH_PRESETS.sourcedFact),
      officialPlan: projectPrimaryTruthStatus(TRUTH_PRESETS.officialPlan),
      futureConcept: projectPrimaryTruthStatus(TRUTH_PRESETS.futureConcept),
      simulatedExperience: projectPrimaryTruthStatus(TRUTH_PRESETS.simulatedExperience),
    }).toEqual({
      sourcedFact: "SOURCED RECORD",
      officialPlan: "PLANNED",
      futureConcept: "CONCEPTUAL",
      simulatedExperience: "SIMULATED",
    });
  });

  it("requires every simulated experience to be non-operational", () => {
    expect(validateTruthDescriptor(SIMULATED_NON_OPERATIONAL_TRUTH)).toEqual([]);

    const invalid = {
      ...SIMULATED_NON_OPERATIONAL_TRUTH,
      operationalStatus: "operational",
    } as TruthDescriptor;
    expect(validateTruthDescriptor(invalid)).toEqual([
      {
        path: "truth.operationalStatus",
        message: "A simulated experience must be explicitly non-operational.",
      },
    ]);
  });
});

describe("service-to-network contracts", () => {
  it("has one valid bilingual dependency for every service", () => {
    expect(
      validateServiceNetworkDependencies(SERVICE_NETWORK_DEPENDENCIES, SERVICE_IDS, NETWORK_NODE_IDS),
    ).toEqual([]);
  });

  it("rejects missing services, unknown nodes, duplicate nodes, and incomplete localization", () => {
    const invalid = {
      transit: {
        nodeIds: ["missing-node", "missing-node"],
        description: { en: "Transit" },
      },
      identity: SERVICE_NETWORK_DEPENDENCIES.identity,
      habitat: SERVICE_NETWORK_DEPENDENCIES.habitat,
    };

    const messages = validateServiceNetworkDependencies(invalid, SERVICE_IDS, NETWORK_NODE_IDS)
      .map((issue) => issue.message);

    expect(messages).toContain("Chinese text is required.");
    expect(messages).toContain("Duplicate stable ID: missing-node.");
    expect(messages.filter((message) => message === "Unknown network node ID: missing-node.")).toHaveLength(2);
    expect(messages).toContain("Service dependency is required.");
  });

  it("preserves dependency matching when services are reordered", () => {
    const original = Object.fromEntries(
      servicePages.map((service) => [service.slug, SERVICE_NETWORK_DEPENDENCIES[service.slug].description]),
    );
    const reordered = Object.fromEntries(
      [...servicePages].reverse().map((service) => [service.slug, SERVICE_NETWORK_DEPENDENCIES[service.slug].description]),
    );

    expect(reordered).toEqual(original);
  });
});
