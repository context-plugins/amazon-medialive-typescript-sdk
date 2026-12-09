import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MotionGraphicsInsertion = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type MotionGraphicsInsertion =
  | (typeof MotionGraphicsInsertion)[keyof typeof MotionGraphicsInsertion]
  | (string & {});

export const motionGraphicsInsertionSchema: EnumSchema<MotionGraphicsInsertion> =
  s.enumOf<MotionGraphicsInsertion>(MotionGraphicsInsertion);
