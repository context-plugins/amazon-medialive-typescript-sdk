import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enables Nielsen PCM to ID3 tagging */
export const NielsenPcmToId3Tagging = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type NielsenPcmToId3Tagging =
  | (typeof NielsenPcmToId3Tagging)[keyof typeof NielsenPcmToId3Tagging]
  | (string & {});

export const nielsenPcmToId3TaggingSchema: EnumSchema<NielsenPcmToId3Tagging> =
  s.enumOf<NielsenPcmToId3Tagging>(NielsenPcmToId3Tagging);
