import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Input codec */
export const Codec = {
  Mpeg2: "MPEG2",
  Avc: "AVC",
  Hevc: "HEVC",
} as const;
export type Codec = (typeof Codec)[keyof typeof Codec] | (string & {});

export const codecSchema: EnumSchema<Codec> = s.enumOf<Codec>(Codec);
