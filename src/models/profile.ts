import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** AAC Profile. */
export const Profile = {
  Hev1: "HEV1",
  Hev2: "HEV2",
  Lc: "LC",
} as const;
export type Profile = (typeof Profile)[keyof typeof Profile] | (string & {});

export const profileSchema: EnumSchema<Profile> = s.enumOf<Profile>(Profile);
