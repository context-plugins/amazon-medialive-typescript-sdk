import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmbeddedCaptionPositionSettings = {
  /**
   * Specifies the vertical position of the caption as a row counted from the top of the output. Row
   * 1 is the topmost row. Acceptable values are 1 through 15.
   */
  yPositionLine?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const embeddedCaptionPositionSettingsSchema: Schema<EmbeddedCaptionPositionSettings> =
  s.object<EmbeddedCaptionPositionSettings>(
    {
      yPositionLine: s.optional(s.int()),
      _keysMap: {
        yPositionLine: "YPositionLine",
      },
    },
    { additionalProperties: s.json() },
  );
