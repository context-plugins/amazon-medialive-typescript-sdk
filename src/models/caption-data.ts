import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls the types of data that passes to onCaptionInfo outputs. If set to 'all' then 608 and 708
 * carried DTVCC data will be passed. If set to 'field1AndField2608' then DTVCC data will be
 * stripped out, but 608 data from both fields will be passed. If set to 'field1608' then only the
 * data carried in 608 from field 1 video will be passed.
 */
export const CaptionData = {
  All: "ALL",
  Field1608: "FIELD1_608",
  Field1AndField2608: "FIELD1_AND_FIELD2_608",
} as const;
export type CaptionData = (typeof CaptionData)[keyof typeof CaptionData] | (string & {});

export const captionDataSchema: EnumSchema<CaptionData> = s.enumOf<CaptionData>(CaptionData);
