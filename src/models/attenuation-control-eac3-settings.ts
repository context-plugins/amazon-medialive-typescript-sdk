import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to attenuate3Db, applies a 3 dB attenuation to the surround channels. Only used for 3/2
 * coding mode.
 */
export const AttenuationControlEac3Settings = {
  Attenuate3Db: "ATTENUATE_3_DB",
  None: "NONE",
} as const;
export type AttenuationControlEac3Settings =
  | (typeof AttenuationControlEac3Settings)[keyof typeof AttenuationControlEac3Settings]
  | (string & {});

export const attenuationControlEac3SettingsSchema: EnumSchema<AttenuationControlEac3Settings> =
  s.enumOf<AttenuationControlEac3Settings>(AttenuationControlEac3Settings);
