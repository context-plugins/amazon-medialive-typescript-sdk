import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fillLineGapSchema, type FillLineGap } from "./fill-line-gap.js";
import { styleControlSchema, type StyleControl } from "./style-control.js";

export type EbuTtDDestinationSettings = {
  /**
   * Complete this field if you want to include the name of the copyright holder in the copyright
   * tag in the captions metadata.
   */
  copyrightHolder?: string;
  /**
   * Specifies how to handle the gap between the lines (in multi-line captions). ENABLED: Fill with
   * the captions background color (as specified in the input captions). DISABLED: Leave the gap
   * unfilled
   */
  fillLineGap?: FillLineGap;
  /**
   * Specifies the font family to include in the font data attached to the EBU-TT captions. Valid
   * only if style_control is set to include. (If style_control is set to exclude, the font family
   * is always set to monospaced.) Enter a list of font families, as a comma-separated list of font
   * names, in order of preference. The name can be a font family (such as Arial), or a generic font
   * family (such as serif), or default (to let the downstream player choose the font). Or leave
   * blank to set the family to monospace. Note that you can specify only the font family. All other
   * style information (color, bold, po
   */
  fontFamily?: string;
  /**
   * Specifies the style information to include in the font data that is attached to the EBU-TT
   * captions. INCLUDE: Take the style information from the source captions and include that
   * information in the font data attached to the EBU-TT captions. This option is valid only if the
   * source captions are Embedded or Teletext. EXCLUDE: Set the font family to monospaced. Do not
   * include any other style information.
   */
  styleControl?: StyleControl;
  /**
   * Specifies the default font size as a percentage of the computed cell size. Valid only if the
   * defaultLineHeight is also set. If you leave this field empty, the default font size is 80% of
   * the cell size.
   */
  defaultFontSize?: number;
  /** Documentation update needed */
  defaultLineHeight?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebuTtDDestinationSettingsSchema: Schema<EbuTtDDestinationSettings> =
  s.object<EbuTtDDestinationSettings>(
    {
      copyrightHolder: s.optional(s.string()),
      fillLineGap: s.optional(s.lazy(() => fillLineGapSchema)),
      fontFamily: s.optional(s.string()),
      styleControl: s.optional(s.lazy(() => styleControlSchema)),
      defaultFontSize: s.optional(s.int()),
      defaultLineHeight: s.optional(s.int()),
      _keysMap: {
        copyrightHolder: "CopyrightHolder",
        fillLineGap: "FillLineGap",
        fontFamily: "FontFamily",
        styleControl: "StyleControl",
        defaultFontSize: "DefaultFontSize",
        defaultLineHeight: "DefaultLineHeight",
      },
    },
    { additionalProperties: s.json() },
  );
