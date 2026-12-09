import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Configures whether MediaLive will write AFD values into the video. AUTO: MediaLive will try to
 * preserve the input AFD value (in cases where multiple AFD values are valid). FIXED: the AFD value
 * will be the value configured in the fixedAfd parameter. NONE: MediaLive won't write AFD into the
 * video
 */
export const AfdSignaling = {
  Auto: "AUTO",
  Fixed: "FIXED",
  None: "NONE",
} as const;
export type AfdSignaling = (typeof AfdSignaling)[keyof typeof AfdSignaling] | (string & {});

export const afdSignalingSchema: EnumSchema<AfdSignaling> = s.enumOf<AfdSignaling>(AfdSignaling);
