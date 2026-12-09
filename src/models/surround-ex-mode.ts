import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When encoding 3/2 audio, sets whether an extra center back surround channel is matrix encoded
 * into the left and right surround channels.
 */
export const SurroundExMode = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
  NotIndicated: "NOT_INDICATED",
} as const;
export type SurroundExMode = (typeof SurroundExMode)[keyof typeof SurroundExMode] | (string & {});

export const surroundExModeSchema: EnumSchema<SurroundExMode> = s.enumOf<SurroundExMode>(SurroundExMode);
