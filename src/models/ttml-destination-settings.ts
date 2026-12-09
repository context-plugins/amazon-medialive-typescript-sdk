import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  styleControlTtmlDestinationSettingsSchema,
  type StyleControlTtmlDestinationSettings,
} from "./style-control-ttml-destination-settings.js";
import {
  textCaptionPositionSettingsSchema,
  type TextCaptionPositionSettings,
} from "./text-caption-position-settings.js";

export type TtmlDestinationSettings = {
  /**
   * Controls the source of style and position information for the output captions. PASSTHROUGH -
   * Preserve the style and position from the source captions. USE_CONFIGURED - Don't pass through
   * the style. The output captions will use the default styling. MANUAL - Applies the specified
   * styling and positioning. All other styling and positioning is given default values.
   */
  styleControl?: StyleControlTtmlDestinationSettings;
  position?: TextCaptionPositionSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ttmlDestinationSettingsSchema: Schema<TtmlDestinationSettings> =
  s.object<TtmlDestinationSettings>(
    {
      styleControl: s.optional(s.lazy(() => styleControlTtmlDestinationSettingsSchema)),
      position: s.optional(s.lazy(() => textCaptionPositionSettingsSchema)),
      _keysMap: {
        styleControl: "StyleControl",
        position: "Position",
      },
    },
    { additionalProperties: s.json() },
  );
