import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to include the color space metadata. The metadata describes the color space
 * that applies to the video (the colorSpace field). We recommend that you insert the metadata.
 */
export const ColorMetadataMpeg2Settings = {
  Ignore: "IGNORE",
  Insert: "INSERT",
} as const;
export type ColorMetadataMpeg2Settings =
  | (typeof ColorMetadataMpeg2Settings)[keyof typeof ColorMetadataMpeg2Settings]
  | (string & {});

export const colorMetadataMpeg2SettingsSchema: EnumSchema<ColorMetadataMpeg2Settings> =
  s.enumOf<ColorMetadataMpeg2Settings>(ColorMetadataMpeg2Settings);
