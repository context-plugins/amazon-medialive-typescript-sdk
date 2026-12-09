import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the bitstream mode (bsmod) for the emitted AC-3 stream. See ATSC A/52-2012 for
 * background on these values.
 */
export const BitstreamMode = {
  Commentary: "COMMENTARY",
  CompleteMain: "COMPLETE_MAIN",
  Dialogue: "DIALOGUE",
  Emergency: "EMERGENCY",
  HearingImpaired: "HEARING_IMPAIRED",
  MusicAndEffects: "MUSIC_AND_EFFECTS",
  VisuallyImpaired: "VISUALLY_IMPAIRED",
  VoiceOver: "VOICE_OVER",
} as const;
export type BitstreamMode = (typeof BitstreamMode)[keyof typeof BitstreamMode] | (string & {});

export const bitstreamModeSchema: EnumSchema<BitstreamMode> = s.enumOf<BitstreamMode>(BitstreamMode);
