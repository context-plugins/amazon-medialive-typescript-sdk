import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Applies a 3 dB attenuation to the surround channels. Applies only when the coding mode parameter
 * is CODING_MODE_3_2_LFE.
 */
export const AttenuationControl = {
  Attenuate3Db: "ATTENUATE_3_DB",
  None: "NONE",
} as const;
export type AttenuationControl = (typeof AttenuationControl)[keyof typeof AttenuationControl] | (string & {});

export const attenuationControlSchema: EnumSchema<AttenuationControl> =
  s.enumOf<AttenuationControl>(AttenuationControl);
