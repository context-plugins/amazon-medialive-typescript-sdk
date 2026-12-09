import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Time unit for segment length parameter. */
export const SegmentLengthUnits = {
  Milliseconds: "MILLISECONDS",
  Seconds: "SECONDS",
} as const;
export type SegmentLengthUnits = (typeof SegmentLengthUnits)[keyof typeof SegmentLengthUnits] | (string & {});

export const segmentLengthUnitsSchema: EnumSchema<SegmentLengthUnits> =
  s.enumOf<SegmentLengthUnits>(SegmentLengthUnits);
