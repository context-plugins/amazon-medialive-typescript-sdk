import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When vbr, does not insert null packets into transport stream to fill specified bitrate. The
 * bitrate setting acts as the maximum bitrate when vbr is set.
 */
export const RateMode = {
  Cbr: "CBR",
  Vbr: "VBR",
} as const;
export type RateMode = (typeof RateMode)[keyof typeof RateMode] | (string & {});

export const rateModeSchema: EnumSchema<RateMode> = s.enumOf<RateMode>(RateMode);
