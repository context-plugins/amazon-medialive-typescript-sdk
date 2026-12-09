import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sets the Dolby dynamic range compression profile. */
export const DrcLine = {
  FilmLight: "FILM_LIGHT",
  FilmStandard: "FILM_STANDARD",
  MusicLight: "MUSIC_LIGHT",
  MusicStandard: "MUSIC_STANDARD",
  None: "NONE",
  Speech: "SPEECH",
} as const;
export type DrcLine = (typeof DrcLine)[keyof typeof DrcLine] | (string & {});

export const drcLineSchema: EnumSchema<DrcLine> = s.enumOf<DrcLine>(DrcLine);
