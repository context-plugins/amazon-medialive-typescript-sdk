import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Identifies the source for the timecode that will be associated with the events outputs. -Embedded
 * (embedded): Initialize the output timecode with timecode from the the source. If no embedded
 * timecode is detected in the source, the system falls back to using "Start at 0" (zerobased).
 * -System Clock (systemclock): Use the UTC time. -Start at 0 (zerobased): The time of the first
 * frame of the event will be 00:00:00:00.
 */
export const Source = {
  Embedded: "EMBEDDED",
  Systemclock: "SYSTEMCLOCK",
  Zerobased: "ZEROBASED",
} as const;
export type Source = (typeof Source)[keyof typeof Source] | (string & {});

export const sourceSchema: EnumSchema<Source> = s.enumOf<Source>(Source);
