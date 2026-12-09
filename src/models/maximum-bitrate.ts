import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Maximum input bitrate, categorized coarsely */
export const MaximumBitrate = {
  Max10Mbps: "MAX_10_MBPS",
  Max20Mbps: "MAX_20_MBPS",
  Max50Mbps: "MAX_50_MBPS",
} as const;
export type MaximumBitrate = (typeof MaximumBitrate)[keyof typeof MaximumBitrate] | (string & {});

export const maximumBitrateSchema: EnumSchema<MaximumBitrate> = s.enumOf<MaximumBitrate>(MaximumBitrate);
