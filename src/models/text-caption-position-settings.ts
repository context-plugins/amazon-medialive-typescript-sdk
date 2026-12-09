import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TextCaptionPositionSettings = {
  /**
   * Specifies the vertical position of the top edge of the caption relative to the top of the
   * output as a percentage. A value of 0 places the caption at the top of the output and 100 at the
   * bottom.
   */
  yPositionPercentage?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const textCaptionPositionSettingsSchema: Schema<TextCaptionPositionSettings> =
  s.object<TextCaptionPositionSettings>(
    {
      yPositionPercentage: s.optional(s.int()),
      _keysMap: {
        yPositionPercentage: "YPositionPercentage",
      },
    },
    { additionalProperties: s.json() },
  );
