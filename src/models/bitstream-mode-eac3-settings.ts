import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the bitstream mode (bsmod) for the emitted E-AC-3 stream. See ATSC A/52-2012 (Annex E)
 * for background on these values.
 */
export const BitstreamModeEac3Settings = {
  Commentary: "COMMENTARY",
  CompleteMain: "COMPLETE_MAIN",
  Emergency: "EMERGENCY",
  HearingImpaired: "HEARING_IMPAIRED",
  VisuallyImpaired: "VISUALLY_IMPAIRED",
} as const;
export type BitstreamModeEac3Settings =
  | (typeof BitstreamModeEac3Settings)[keyof typeof BitstreamModeEac3Settings]
  | (string & {});

export const bitstreamModeEac3SettingsSchema: EnumSchema<BitstreamModeEac3Settings> =
  s.enumOf<BitstreamModeEac3Settings>(BitstreamModeEac3Settings);
