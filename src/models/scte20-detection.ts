import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Set to "auto" to handle streams with intermittent and/or non-aligned SCTE-20 and Embedded
 * captions.
 */
export const Scte20Detection = {
  Auto: "AUTO",
  Off: "OFF",
} as const;
export type Scte20Detection = (typeof Scte20Detection)[keyof typeof Scte20Detection] | (string & {});

export const scte20DetectionSchema: EnumSchema<Scte20Detection> = s.enumOf<Scte20Detection>(Scte20Detection);
