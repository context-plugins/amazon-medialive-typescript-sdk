import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The vendor-provided profile choice. */
export const ProfileCamcording = {
  Camcording: "CAMCORDING",
  Custom: "CUSTOM",
  Default: "DEFAULT",
  Hq: "HQ",
  Mezzanine: "MEZZANINE",
  Robust: "ROBUST",
} as const;
export type ProfileCamcording = (typeof ProfileCamcording)[keyof typeof ProfileCamcording] | (string & {});

export const profileCamcordingSchema: EnumSchema<ProfileCamcording> =
  s.enumOf<ProfileCamcording>(ProfileCamcording);
