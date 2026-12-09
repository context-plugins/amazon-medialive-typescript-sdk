import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose the type of color space conversion to apply to the output. For detailed information on
 * setting up both the input and the output to obtain the desired color space in the output, see the
 * section on \"MediaLive Features - Video - color space\" in the MediaLive User Guide. PASSTHROUGH:
 * Keep the color space of the input content - do not convert it. AUTO:Convert all content that is
 * SD to rec 601, and convert all content that is HD to rec 709.
 */
export const ColorSpace = {
  Auto: "AUTO",
  Passthrough: "PASSTHROUGH",
} as const;
export type ColorSpace = (typeof ColorSpace)[keyof typeof ColorSpace] | (string & {});

export const colorSpaceSchema: EnumSchema<ColorSpace> = s.enumOf<ColorSpace>(ColorSpace);
