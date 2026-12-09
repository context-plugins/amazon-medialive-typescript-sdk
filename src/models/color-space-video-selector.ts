import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls how MediaLive will use the color space metadata from the source. Typically, choose
 * FOLLOW, which means to use the color space metadata without changing it. Or choose another value
 * (a standard). In this case, the handling is controlled by the colorspaceUsage property.
 */
export const ColorSpaceVideoSelector = {
  Follow: "FOLLOW",
  Hdr10: "HDR10",
  Hlg2020: "HLG_2020",
  Rec601: "REC_601",
  Rec709: "REC_709",
} as const;
export type ColorSpaceVideoSelector =
  | (typeof ColorSpaceVideoSelector)[keyof typeof ColorSpaceVideoSelector]
  | (string & {});

export const colorSpaceVideoSelectorSchema: EnumSchema<ColorSpaceVideoSelector> =
  s.enumOf<ColorSpaceVideoSelector>(ColorSpaceVideoSelector);
