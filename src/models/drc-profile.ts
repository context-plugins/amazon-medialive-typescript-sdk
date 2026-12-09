import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If set to filmStandard, adds dynamic range compression signaling to the output bitstream as
 * defined in the Dolby Digital specification.
 */
export const DrcProfile = {
  FilmStandard: "FILM_STANDARD",
  None: "NONE",
} as const;
export type DrcProfile = (typeof DrcProfile)[keyof typeof DrcProfile] | (string & {});

export const drcProfileSchema: EnumSchema<DrcProfile> = s.enumOf<DrcProfile>(DrcProfile);
