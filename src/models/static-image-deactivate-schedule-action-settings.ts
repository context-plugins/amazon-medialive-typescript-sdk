import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StaticImageDeactivateScheduleActionSettings = {
  /** The time in milliseconds for the image to fade out. Default is 0 (no fade-out). */
  fadeOut?: number;
  /** The image overlay layer to deactivate, 0 to 7. Default is 0. */
  layer?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const staticImageDeactivateScheduleActionSettingsSchema: Schema<StaticImageDeactivateScheduleActionSettings> =
  s.object<StaticImageDeactivateScheduleActionSettings>(
    {
      fadeOut: s.optional(s.int()),
      layer: s.optional(s.int()),
      _keysMap: {
        fadeOut: "FadeOut",
        layer: "Layer",
      },
    },
    { additionalProperties: s.json() },
  );
