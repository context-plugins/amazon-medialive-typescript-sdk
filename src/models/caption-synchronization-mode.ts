import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Controls whether MediaLive delays video to synchronize captions with audio and video output. */
export const CaptionSynchronizationMode = {
  NoVideoDelay: "NO_VIDEO_DELAY",
  VideoAlignedCaptions: "VIDEO_ALIGNED_CAPTIONS",
} as const;
export type CaptionSynchronizationMode =
  | (typeof CaptionSynchronizationMode)[keyof typeof CaptionSynchronizationMode]
  | (string & {});

export const captionSynchronizationModeSchema: EnumSchema<CaptionSynchronizationMode> =
  s.enumOf<CaptionSynchronizationMode>(CaptionSynchronizationMode);
