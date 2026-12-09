import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Sets the amount of lookahead. A value of LOW can decrease latency and memory usage. A value of
 * HIGH can produce better quality for certain content.
 */
export const LookAheadRateControl = {
  High: "HIGH",
  Low: "LOW",
  Medium: "MEDIUM",
} as const;
export type LookAheadRateControl =
  | (typeof LookAheadRateControl)[keyof typeof LookAheadRateControl]
  | (string & {});

export const lookAheadRateControlSchema: EnumSchema<LookAheadRateControl> =
  s.enumOf<LookAheadRateControl>(LookAheadRateControl);
