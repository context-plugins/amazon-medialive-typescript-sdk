import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The source of the timecodes in the source being clipped. */
export const InputTimecodeSource = {
  Zerobased: "ZEROBASED",
  Embedded: "EMBEDDED",
} as const;
export type InputTimecodeSource =
  | (typeof InputTimecodeSource)[keyof typeof InputTimecodeSource]
  | (string & {});

export const inputTimecodeSourceSchema: EnumSchema<InputTimecodeSource> =
  s.enumOf<InputTimecodeSource>(InputTimecodeSource);
