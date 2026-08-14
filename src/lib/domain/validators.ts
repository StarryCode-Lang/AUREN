import type { LocalizedText } from "@/lib/domain/localized";
import type { TruthDescriptor } from "@/lib/domain/truth";

const STABLE_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type ContractIssue = Readonly<{
  path: string;
  message: string;
}>;

export function validateStableIds(ids: readonly string[], path = "ids"): ContractIssue[] {
  const issues: ContractIssue[] = [];
  const seen = new Set<string>();

  ids.forEach((id, index) => {
    const itemPath = `${path}[${index}]`;
    if (!STABLE_ID_PATTERN.test(id)) {
      issues.push({ path: itemPath, message: "Stable IDs must use lowercase kebab-case." });
    }
    if (seen.has(id)) {
      issues.push({ path: itemPath, message: `Duplicate stable ID: ${id}.` });
    }
    seen.add(id);
  });

  return issues;
}

export function validateLocalizedText(value: Partial<LocalizedText> | undefined, path: string): ContractIssue[] {
  if (!value) return [{ path, message: "Localized text is required." }];

  const issues: ContractIssue[] = [];
  if (!value.en?.trim()) issues.push({ path: `${path}.en`, message: "English text is required." });
  if (!value.zh?.trim()) issues.push({ path: `${path}.zh`, message: "Chinese text is required." });
  return issues;
}

export function validateTruthDescriptor(truth: TruthDescriptor, path = "truth"): ContractIssue[] {
  const issues: ContractIssue[] = [];

  if (truth.experience === "simulated" && truth.operationalStatus !== "non-operational") {
    issues.push({
      path: `${path}.operationalStatus`,
      message: "A simulated experience must be explicitly non-operational.",
    });
  }

  if (truth.experience === "conceptual" && truth.operationalStatus === "operational") {
    issues.push({
      path: `${path}.operationalStatus`,
      message: "A conceptual experience cannot claim operational availability.",
    });
  }

  return issues;
}

export function validateServiceNetworkDependencies(
  dependencies: Readonly<Record<string, { nodeIds: readonly string[]; description: Partial<LocalizedText> }>>,
  serviceIds: readonly string[],
  networkNodeIds: readonly string[],
): ContractIssue[] {
  const issues: ContractIssue[] = [];
  const knownServices = new Set(serviceIds);
  const knownNodes = new Set(networkNodeIds);

  for (const serviceId of serviceIds) {
    const dependency = dependencies[serviceId];
    if (!dependency) {
      issues.push({ path: `serviceNetworkDependencies.${serviceId}`, message: "Service dependency is required." });
      continue;
    }

    issues.push(...validateLocalizedText(dependency.description, `serviceNetworkDependencies.${serviceId}.description`));
    issues.push(...validateStableIds(dependency.nodeIds, `serviceNetworkDependencies.${serviceId}.nodeIds`));

    for (const nodeId of dependency.nodeIds) {
      if (!knownNodes.has(nodeId)) {
        issues.push({
          path: `serviceNetworkDependencies.${serviceId}.nodeIds`,
          message: `Unknown network node ID: ${nodeId}.`,
        });
      }
    }
  }

  for (const serviceId of Object.keys(dependencies)) {
    if (!knownServices.has(serviceId)) {
      issues.push({ path: `serviceNetworkDependencies.${serviceId}`, message: `Unknown service ID: ${serviceId}.` });
    }
  }

  return issues;
}
