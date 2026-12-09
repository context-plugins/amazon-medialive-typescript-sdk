import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Sets the profile for heavy Dolby dynamic range compression, ensures that the instantaneous signal
 * peaks do not exceed specified levels.
 */
export const DrcRf = {
  FilmLight: "FILM_LIGHT",
  FilmStandard: "FILM_STANDARD",
  MusicLight: "MUSIC_LIGHT",
  MusicStandard: "MUSIC_STANDARD",
  None: "NONE",
  Speech: "SPEECH",
} as const;
export type DrcRf = (typeof DrcRf)[keyof typeof DrcRf] | (string & {});

export const drcRfSchema: EnumSchema<DrcRf> = s.enumOf<DrcRf>(DrcRf);
