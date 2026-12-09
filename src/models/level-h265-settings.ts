import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** H.265 Level. */
export const LevelH265Settings = {
  H265Level1: "H265_LEVEL_1",
  H265Level2: "H265_LEVEL_2",
  H265Level21: "H265_LEVEL_2_1",
  H265Level3: "H265_LEVEL_3",
  H265Level31: "H265_LEVEL_3_1",
  H265Level4: "H265_LEVEL_4",
  H265Level41: "H265_LEVEL_4_1",
  H265Level5: "H265_LEVEL_5",
  H265Level51: "H265_LEVEL_5_1",
  H265Level52: "H265_LEVEL_5_2",
  H265Level6: "H265_LEVEL_6",
  H265Level61: "H265_LEVEL_6_1",
  H265Level62: "H265_LEVEL_6_2",
  H265LevelAuto: "H265_LEVEL_AUTO",
} as const;
export type LevelH265Settings = (typeof LevelH265Settings)[keyof typeof LevelH265Settings] | (string & {});

export const levelH265SettingsSchema: EnumSchema<LevelH265Settings> =
  s.enumOf<LevelH265Settings>(LevelH265Settings);
