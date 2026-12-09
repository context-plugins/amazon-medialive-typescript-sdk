import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls whether the color and position of the source captions is passed through to the WebVTT
 * output captions. PASSTHROUGH - Valid only if the source captions are EMBEDDED, TELETEXT, or SMART
 * SUBTITLES. NO_STYLE_DATA - Don't pass through the style. The output captions will not contain any
 * font styling information. MANUAL - Applies the specified styling and positioning. All other
 * styling and positioning is given default values.
 */
export const StyleControlWebvttDestinationSettings = {
  NoStyleData: "NO_STYLE_DATA",
  Passthrough: "PASSTHROUGH",
  Manual: "MANUAL",
} as const;
export type StyleControlWebvttDestinationSettings =
  | (typeof StyleControlWebvttDestinationSettings)[keyof typeof StyleControlWebvttDestinationSettings]
  | (string & {});

export const styleControlWebvttDestinationSettingsSchema: EnumSchema<StyleControlWebvttDestinationSettings> =
  s.enumOf<StyleControlWebvttDestinationSettings>(StyleControlWebvttDestinationSettings);
