import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Type of timestamp date offset to use. - useEventStartDate: Use the date the event was started as
 * the offset - useConfiguredOffset: Use an explicitly configured date as the offset
 */
export const TimestampOffsetMode = {
  UseConfiguredOffset: "USE_CONFIGURED_OFFSET",
  UseEventStartDate: "USE_EVENT_START_DATE",
} as const;
export type TimestampOffsetMode =
  | (typeof TimestampOffsetMode)[keyof typeof TimestampOffsetMode]
  | (string & {});

export const timestampOffsetModeSchema: EnumSchema<TimestampOffsetMode> =
  s.enumOf<TimestampOffsetMode>(TimestampOffsetMode);
