import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  embeddedCaptionPositionSettingsSchema,
  type EmbeddedCaptionPositionSettings,
} from "./embedded-caption-position-settings.js";
import {
  styleControlEmbeddedDestinationSettingsSchema,
  type StyleControlEmbeddedDestinationSettings,
} from "./style-control-embedded-destination-settings.js";

export type EmbeddedDestinationSettings = {
  position?: EmbeddedCaptionPositionSettings;
  /**
   * Controls the source of position and style information for the output captions. - "passthrough":
   * Carry the caption position and style from the source captions. When the source captions are
   * embedded, SCTE-20, or ancillary, the position and style are preserved exactly. When the source
   * captions are another format, the position and any supported style are carried over. - "manual":
   * Applies the specified styling and positioning. All other styling and positioning is given
   * default values.
   */
  styleControl?: StyleControlEmbeddedDestinationSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const embeddedDestinationSettingsSchema: Schema<EmbeddedDestinationSettings> =
  s.object<EmbeddedDestinationSettings>(
    {
      position: s.optional(s.lazy(() => embeddedCaptionPositionSettingsSchema)),
      styleControl: s.optional(s.lazy(() => styleControlEmbeddedDestinationSettingsSchema)),
      _keysMap: {
        position: "Position",
        styleControl: "StyleControl",
      },
    },
    { additionalProperties: s.json() },
  );
