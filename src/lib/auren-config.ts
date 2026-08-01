export type MotionMode = "full" | "reduced" | "static";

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
}

/**
 * Shared V1 switches. Keep product-level capability decisions here instead of
 * scattering them through page components.
 */
export const aurenConfig: AurenConfig = {
  version: "1.0.0",
  theme: "moon-white",
  defaultLanguage: "zh-CN",
  enableAIRouting: true,
  enableFullMotion: true,
  enableSpatialMotion: true,
  enableArchive: true,
  enableMissionTracking: true,
  conceptMode: true,
};
