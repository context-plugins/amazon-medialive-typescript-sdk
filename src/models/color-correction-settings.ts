import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { colorCorrectionSchema, type ColorCorrection } from "./color-correction.js";

export type ColorCorrectionSettings = {
  /**
   * An array of colorCorrections that applies when you are using 3D LUT files to perform color
   * conversion on video. Each colorCorrection contains one 3D LUT file (that defines the color
   * mapping for converting an input color space to an output color space), and the input/output
   * combination that this 3D LUT file applies to. MediaLive reads the color space in the input
   * metadata, determines the color space that you have specified for the output, and finds and uses
   * the LUT file that applies to this combination.
   */
  globalColorCorrections: ColorCorrection[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const colorCorrectionSettingsSchema: Schema<ColorCorrectionSettings> =
  s.object<ColorCorrectionSettings>(
    {
      globalColorCorrections: s.array(s.lazy(() => colorCorrectionSchema)),
      _keysMap: {
        globalColorCorrections: "GlobalColorCorrections",
      },
    },
    { additionalProperties: s.json() },
  );
