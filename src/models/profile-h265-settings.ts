import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** H.265 Profile. */
export const ProfileH265Settings = {
  Main: "MAIN",
  Main10Bit: "MAIN_10BIT",
} as const;
export type ProfileH265Settings =
  | (typeof ProfileH265Settings)[keyof typeof ProfileH265Settings]
  | (string & {});

export const profileH265SettingsSchema: EnumSchema<ProfileH265Settings> =
  s.enumOf<ProfileH265Settings>(ProfileH265Settings);
