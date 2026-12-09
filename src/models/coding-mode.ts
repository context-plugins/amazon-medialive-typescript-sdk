import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Mono, Stereo, or 5.1 channel layout. Valid values depend on rate control mode and profile. The
 * adReceiverMix setting receives a stereo description plus control track and emits a mono AAC
 * encode of the description track, with control data emitted in the PES header as per ETSI TS 101
 * 154 Annex E.
 */
export const CodingMode = {
  AdReceiverMix: "AD_RECEIVER_MIX",
  CodingMode10: "CODING_MODE_1_0",
  CodingMode11: "CODING_MODE_1_1",
  CodingMode20: "CODING_MODE_2_0",
  CodingMode51: "CODING_MODE_5_1",
} as const;
export type CodingMode = (typeof CodingMode)[keyof typeof CodingMode] | (string & {});

export const codingModeSchema: EnumSchema<CodingMode> = s.enumOf<CodingMode>(CodingMode);
