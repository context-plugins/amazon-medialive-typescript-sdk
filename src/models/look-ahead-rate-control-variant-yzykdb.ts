import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Amount of lookahead. A value of low can decrease latency and memory usage, while high can produce
 * better quality for certain content.
 */
export const LookAheadRateControlVariantYzykdb = {
  High: "HIGH",
  Low: "LOW",
  Medium: "MEDIUM",
} as const;
export type LookAheadRateControlVariantYzykdb =
  | (typeof LookAheadRateControlVariantYzykdb)[keyof typeof LookAheadRateControlVariantYzykdb]
  | (string & {});

export const lookAheadRateControlVariantYzykdbSchema: EnumSchema<LookAheadRateControlVariantYzykdb> =
  s.enumOf<LookAheadRateControlVariantYzykdb>(LookAheadRateControlVariantYzykdb);
