import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enables the output static image overlay feature. Enabling this feature allows you to send channel
 * schedule updates to display/clear/modify image overlays on an output-by-output bases.
 */
export const OutputStaticImageOverlayScheduleActions = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type OutputStaticImageOverlayScheduleActions =
  | (typeof OutputStaticImageOverlayScheduleActions)[keyof typeof OutputStaticImageOverlayScheduleActions]
  | (string & {});

export const outputStaticImageOverlayScheduleActionsSchema: EnumSchema<OutputStaticImageOverlayScheduleActions> =
  s.enumOf<OutputStaticImageOverlayScheduleActions>(OutputStaticImageOverlayScheduleActions);
