import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When videoAndFixedIntervals is selected, audio EBP markers will be added to partitions 3 and 4.
 * The interval between these additional markers will be fixed, and will be slightly shorter than
 * the video EBP marker interval. Only available when EBP Cablelabs segmentation markers are
 * selected. Partitions 1 and 2 will always follow the video interval.
 */
export const EbpAudioInterval = {
  VideoAndFixedIntervals: "VIDEO_AND_FIXED_INTERVALS",
  VideoInterval: "VIDEO_INTERVAL",
} as const;
export type EbpAudioInterval = (typeof EbpAudioInterval)[keyof typeof EbpAudioInterval] | (string & {});

export const ebpAudioIntervalSchema: EnumSchema<EbpAudioInterval> =
  s.enumOf<EbpAudioInterval>(EbpAudioInterval);
