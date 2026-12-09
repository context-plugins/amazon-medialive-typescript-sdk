import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates how MediaLive will respond to the AFD values that might be in the input video. If you
 * do not know what AFD signaling is, or if your downstream system has not given you guidance,
 * choose PASSTHROUGH. RESPOND: MediaLive clips the input video using a formula that uses the AFD
 * values (configured in afdSignaling ), the input display aspect ratio, and the output display
 * aspect ratio. MediaLive also includes the AFD values in the output, unless the codec for this
 * encode is FRAME_CAPTURE. PASSTHROUGH: MediaLive ignores the AFD values and does not clip the
 * video. But MediaLive does include the
 */
export const RespondToAfd = {
  None: "NONE",
  Passthrough: "PASSTHROUGH",
  Respond: "RESPOND",
} as const;
export type RespondToAfd = (typeof RespondToAfd)[keyof typeof RespondToAfd] | (string & {});

export const respondToAfdSchema: EnumSchema<RespondToAfd> = s.enumOf<RespondToAfd>(RespondToAfd);
