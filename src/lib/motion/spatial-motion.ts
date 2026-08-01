export const SPATIAL_MOTION_EVENT = "auren:spatial-motion";

export type SpatialMotionEventDetail = {
  enabled: boolean;
};

export function setSpatialMotion(enabled: boolean) {
  window.dispatchEvent(
    new CustomEvent<SpatialMotionEventDetail>(SPATIAL_MOTION_EVENT, {
      detail: { enabled },
    }),
  );
}
