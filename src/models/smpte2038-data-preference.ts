import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to extract applicable ancillary data from a SMPTE-2038 source in this input.
 * Applicable data types are captions, timecode, AFD, and SCTE-104 messages. - PREFER: Extract from
 * SMPTE-2038 if present in this input, otherwise extract from another source (if any). - IGNORE:
 * Never extract any ancillary data from SMPTE-2038.
 */
export const Smpte2038DataPreference = {
  Ignore: "IGNORE",
  Prefer: "PREFER",
} as const;
export type Smpte2038DataPreference =
  | (typeof Smpte2038DataPreference)[keyof typeof Smpte2038DataPreference]
  | (string & {});

export const smpte2038DataPreferenceSchema: EnumSchema<Smpte2038DataPreference> =
  s.enumOf<Smpte2038DataPreference>(Smpte2038DataPreference);
