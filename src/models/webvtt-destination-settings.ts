import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  styleControlWebvttDestinationSettingsSchema,
  type StyleControlWebvttDestinationSettings,
} from "./style-control-webvtt-destination-settings.js";
import {
  textCaptionPositionSettingsSchema,
  type TextCaptionPositionSettings,
} from "./text-caption-position-settings.js";

export type WebvttDestinationSettings = {
  /**
   * Controls whether the color and position of the source captions is passed through to the WebVTT
   * output captions. PASSTHROUGH - Valid only if the source captions are EMBEDDED, TELETEXT, or
   * SMART SUBTITLES. NO_STYLE_DATA - Don't pass through the style. The output captions will not
   * contain any font styling information. MANUAL - Applies the specified styling and positioning.
   * All other styling and positioning is given default values.
   */
  styleControl?: StyleControlWebvttDestinationSettings;
  position?: TextCaptionPositionSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webvttDestinationSettingsSchema: Schema<WebvttDestinationSettings> =
  s.object<WebvttDestinationSettings>(
    {
      styleControl: s.optional(s.lazy(() => styleControlWebvttDestinationSettingsSchema)),
      position: s.optional(s.lazy(() => textCaptionPositionSettingsSchema)),
      _keysMap: {
        styleControl: "StyleControl",
        position: "Position",
      },
    },
    { additionalProperties: s.json() },
  );
