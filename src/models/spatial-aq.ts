import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Spatial AQ makes adjustments within each frame based on spatial variation of content complexity.
 * Enabled: MediaLive will determine the appropriate level of spatial AQ to apply. Disabled: No
 * spatial AQ. For more information, see the topic about video adaptive quantization in the
 * MediaLive user guide.
 */
export const SpatialAq = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type SpatialAq = (typeof SpatialAq)[keyof typeof SpatialAq] | (string & {});

export const spatialAqSchema: EnumSchema<SpatialAq> = s.enumOf<SpatialAq>(SpatialAq);
