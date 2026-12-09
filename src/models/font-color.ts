import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the color of the burned-in captions. This option is not valid for source captions that
 * are STL, 608/embedded or teletext. These source settings are already pre-defined by the caption
 * stream. All burn-in and DVB-Sub font settings must match.
 */
export const FontColor = {
  Black: "BLACK",
  Blue: "BLUE",
  Green: "GREEN",
  Red: "RED",
  White: "WHITE",
  Yellow: "YELLOW",
} as const;
export type FontColor = (typeof FontColor)[keyof typeof FontColor] | (string & {});

export const fontColorSchema: EnumSchema<FontColor> = s.enumOf<FontColor>(FontColor);
