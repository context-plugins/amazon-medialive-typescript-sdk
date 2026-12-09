import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines how timecodes should be inserted into the video elementary stream. - 'disabled': Do
 * not include timecodes - 'picTimingSei': Pass through picture timing SEI messages from the source
 * specified in Timecode Config
 */
export const TimecodeInsertionPictimingsei = {
  Disabled: "DISABLED",
  PicTimingSei: "PIC_TIMING_SEI",
} as const;
export type TimecodeInsertionPictimingsei =
  | (typeof TimecodeInsertionPictimingsei)[keyof typeof TimecodeInsertionPictimingsei]
  | (string & {});

export const timecodeInsertionPictimingseiSchema: EnumSchema<TimecodeInsertionPictimingsei> =
  s.enumOf<TimecodeInsertionPictimingsei>(TimecodeInsertionPictimingsei);
