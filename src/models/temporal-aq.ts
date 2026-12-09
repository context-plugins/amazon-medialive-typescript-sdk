import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Temporal AQ makes adjustments within each frame based on variations in content complexity over
 * time. Enabled: MediaLive will determine the appropriate level of temporal AQ to apply. Disabled:
 * No temporal AQ. For more information, see the topic about video adaptive quantization in the
 * MediaLive user guide.
 */
export const TemporalAq = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type TemporalAq = (typeof TemporalAq)[keyof typeof TemporalAq] | (string & {});

export const temporalAqSchema: EnumSchema<TemporalAq> = s.enumOf<TemporalAq>(TemporalAq);
