import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** H.264 Level. */
export const LevelH264Settings = {
  H264Level1: "H264_LEVEL_1",
  H264Level11: "H264_LEVEL_1_1",
  H264Level12: "H264_LEVEL_1_2",
  H264Level13: "H264_LEVEL_1_3",
  H264Level2: "H264_LEVEL_2",
  H264Level21: "H264_LEVEL_2_1",
  H264Level22: "H264_LEVEL_2_2",
  H264Level3: "H264_LEVEL_3",
  H264Level31: "H264_LEVEL_3_1",
  H264Level32: "H264_LEVEL_3_2",
  H264Level4: "H264_LEVEL_4",
  H264Level41: "H264_LEVEL_4_1",
  H264Level42: "H264_LEVEL_4_2",
  H264Level5: "H264_LEVEL_5",
  H264Level51: "H264_LEVEL_5_1",
  H264Level52: "H264_LEVEL_5_2",
  H264LevelAuto: "H264_LEVEL_AUTO",
} as const;
export type LevelH264Settings = (typeof LevelH264Settings)[keyof typeof LevelH264Settings] | (string & {});

export const levelH264SettingsSchema: EnumSchema<LevelH264Settings> =
  s.enumOf<LevelH264Settings>(LevelH264Settings);
