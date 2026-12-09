import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Includes or excludes EXT-X-PROGRAM-DATE-TIME tag in .m3u8 manifest files. The value is calculated
 * using the program date time clock.
 */
export const ProgramDateTime = {
  Exclude: "EXCLUDE",
  Include: "INCLUDE",
} as const;
export type ProgramDateTime = (typeof ProgramDateTime)[keyof typeof ProgramDateTime] | (string & {});

export const programDateTimeSchema: EnumSchema<ProgramDateTime> = s.enumOf<ProgramDateTime>(ProgramDateTime);
