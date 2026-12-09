import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Choose a timecode burn-in font size */
export const FontSize = {
  ExtraSmall10: "EXTRA_SMALL_10",
  Large48: "LARGE_48",
  Medium32: "MEDIUM_32",
  Small16: "SMALL_16",
} as const;
export type FontSize = (typeof FontSize)[keyof typeof FontSize] | (string & {});

export const fontSizeSchema: EnumSchema<FontSize> = s.enumOf<FontSize>(FontSize);
