import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Spatial AQ makes adjustments within each frame based on spatial variation of content complexity.
 * The value to enter in this field depends on the value in the Adaptive quantization field. For
 * more information, see the topic about video adaptive quantization in the MediaLive user guide.
 */
export const SpatialAqH264Settings = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type SpatialAqH264Settings =
  | (typeof SpatialAqH264Settings)[keyof typeof SpatialAqH264Settings]
  | (string & {});

export const spatialAqH264SettingsSchema: EnumSchema<SpatialAqH264Settings> =
  s.enumOf<SpatialAqH264Settings>(SpatialAqH264Settings);
