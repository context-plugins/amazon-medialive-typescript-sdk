import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Set to enabled to pass through ID3 metadata from the input sources. */
export const TimedMetadataPassthrough = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type TimedMetadataPassthrough =
  | (typeof TimedMetadataPassthrough)[keyof typeof TimedMetadataPassthrough]
  | (string & {});

export const timedMetadataPassthroughSchema: EnumSchema<TimedMetadataPassthrough> =
  s.enumOf<TimedMetadataPassthrough>(TimedMetadataPassthrough);
