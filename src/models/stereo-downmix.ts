import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Stereo downmix preference. Only used for 3/2 coding mode. */
export const StereoDownmix = {
  Dpl2: "DPL2",
  LoRo: "LO_RO",
  LtRt: "LT_RT",
  NotIndicated: "NOT_INDICATED",
} as const;
export type StereoDownmix = (typeof StereoDownmix)[keyof typeof StereoDownmix] | (string & {});

export const stereoDownmixSchema: EnumSchema<StereoDownmix> = s.enumOf<StereoDownmix>(StereoDownmix);
