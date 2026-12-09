import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Corresponds to SCTE-35 archive_allowed_flag. */
export const ArchiveAllowedFlag = {
  ArchiveNotAllowed: "ARCHIVE_NOT_ALLOWED",
  ArchiveAllowed: "ARCHIVE_ALLOWED",
} as const;
export type ArchiveAllowedFlag = (typeof ArchiveAllowedFlag)[keyof typeof ArchiveAllowedFlag] | (string & {});

export const archiveAllowedFlagSchema: EnumSchema<ArchiveAllowedFlag> =
  s.enumOf<ArchiveAllowedFlag>(ArchiveAllowedFlag);
