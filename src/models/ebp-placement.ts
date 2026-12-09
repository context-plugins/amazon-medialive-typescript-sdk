import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls placement of EBP on Audio PIDs. If set to videoAndAudioPids, EBP markers will be placed
 * on the video PID and all audio PIDs. If set to videoPid, EBP markers will be placed on only the
 * video PID.
 */
export const EbpPlacement = {
  VideoAndAudioPids: "VIDEO_AND_AUDIO_PIDS",
  VideoPid: "VIDEO_PID",
} as const;
export type EbpPlacement = (typeof EbpPlacement)[keyof typeof EbpPlacement] | (string & {});

export const ebpPlacementSchema: EnumSchema<EbpPlacement> = s.enumOf<EbpPlacement>(EbpPlacement);
