import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** H.264 Profile. */
export const ProfileH264Settings = {
  Baseline: "BASELINE",
  High: "HIGH",
  High10Bit: "HIGH_10BIT",
  High422: "HIGH_422",
  High42210Bit: "HIGH_422_10BIT",
  Main: "MAIN",
} as const;
export type ProfileH264Settings =
  | (typeof ProfileH264Settings)[keyof typeof ProfileH264Settings]
  | (string & {});

export const profileH264SettingsSchema: EnumSchema<ProfileH264Settings> =
  s.enumOf<ProfileH264Settings>(ProfileH264Settings);
