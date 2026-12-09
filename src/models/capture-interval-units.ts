import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Unit for the frame capture interval. */
export const CaptureIntervalUnits = {
  Milliseconds: "MILLISECONDS",
  Seconds: "SECONDS",
} as const;
export type CaptureIntervalUnits =
  | (typeof CaptureIntervalUnits)[keyof typeof CaptureIntervalUnits]
  | (string & {});

export const captureIntervalUnitsSchema: EnumSchema<CaptureIntervalUnits> =
  s.enumOf<CaptureIntervalUnits>(CaptureIntervalUnits);
