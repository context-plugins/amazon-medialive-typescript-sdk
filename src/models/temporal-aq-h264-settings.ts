import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Temporal makes adjustments within each frame based on variations in content complexity over time.
 * The value to enter in this field depends on the value in the Adaptive quantization field. For
 * more information, see the topic about video adaptive quantization in the MediaLive user guide.
 */
export const TemporalAqH264Settings = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type TemporalAqH264Settings =
  | (typeof TemporalAqH264Settings)[keyof typeof TemporalAqH264Settings]
  | (string & {});

export const temporalAqH264SettingsSchema: EnumSchema<TemporalAqH264Settings> =
  s.enumOf<TemporalAqH264Settings>(TemporalAqH264Settings);
