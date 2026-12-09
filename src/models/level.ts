import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sets the level. This parameter is one of the properties of the encoding scheme for AV1. */
export const Level = {
  Av1Level2: "AV1_LEVEL_2",
  Av1Level21: "AV1_LEVEL_2_1",
  Av1Level3: "AV1_LEVEL_3",
  Av1Level31: "AV1_LEVEL_3_1",
  Av1Level4: "AV1_LEVEL_4",
  Av1Level41: "AV1_LEVEL_4_1",
  Av1Level5: "AV1_LEVEL_5",
  Av1Level51: "AV1_LEVEL_5_1",
  Av1Level52: "AV1_LEVEL_5_2",
  Av1Level53: "AV1_LEVEL_5_3",
  Av1Level6: "AV1_LEVEL_6",
  Av1Level61: "AV1_LEVEL_6_1",
  Av1Level62: "AV1_LEVEL_6_2",
  Av1Level63: "AV1_LEVEL_6_3",
  Av1LevelAuto: "AV1_LEVEL_AUTO",
} as const;
export type Level = (typeof Level)[keyof typeof Level] | (string & {});

export const levelSchema: EnumSchema<Level> = s.enumOf<Level>(Level);
