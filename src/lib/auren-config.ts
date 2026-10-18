export type MotionMode = "full" | "reduced" | "static";

export interface AurenWorldSystem {
  id: string;
  name: string;
  destination: string;
  basePath: string;
  enabled: boolean;
}

export interface AurenConfig {
  version: string;
  theme: "moon-white";
  defaultLanguage: "zh-CN" | "en";
  enableAIRouting: boolean;
  enableFullMotion: boolean;
  enableSpatialMotion: boolean;
  enableArchive: boolean;
  enableMissionTracking: boolean;
  conceptMode: boolean;
  activeSystem: string;
  systems: readonly AurenWorldSystem[];
}

/**
 * Shared release-candidate switches. Keep product-level capability decisions here instead of
 * scattering them through page components.
 */
export const aurenConfig: AurenConfig = {
  version: "2.0.0-rc.1",
  theme: "moon-white",
  defaultLanguage: "zh-CN",
  enableAIRouting: true,
  enableFullMotion: true,
  enableSpatialMotion: true,
  enableArchive: true,
  enableMissionTracking: true,
  conceptMode: true,
  activeSystem: "lunar",
  systems: [
    {
      id: "lunar",
      name: "Lunar System 2.0 RC",
      destination: "moon",
      basePath: "/",
      enabled: true,
    },
  ],
};

const resolvedActiveSystem = aurenConfig.systems.find(
  (system) => system.id === aurenConfig.activeSystem && system.enabled,
);

if (!resolvedActiveSystem) {
  throw new Error(`AUREN active system is not enabled: ${aurenConfig.activeSystem}`);
}

export const activeSystem = resolvedActiveSystem;
