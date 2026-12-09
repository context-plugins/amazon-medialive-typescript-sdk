import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StaticImageOutputDeactivateScheduleActionSettings = {
  /** The time in milliseconds for the image to fade out. Default is 0 (no fade-out). */
  fadeOut?: number;
  /** The image overlay layer to deactivate, 0 to 7. Default is 0. */
  layer?: number;
  /** The name(s) of the output(s) the deactivation should apply to. */
  outputNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const staticImageOutputDeactivateScheduleActionSettingsSchema: Schema<StaticImageOutputDeactivateScheduleActionSettings> =
  s.object<StaticImageOutputDeactivateScheduleActionSettings>(
    {
      fadeOut: s.optional(s.int()),
      layer: s.optional(s.int()),
      outputNames: s.array(s.string()),
      _keysMap: {
        fadeOut: "FadeOut",
        layer: "Layer",
        outputNames: "OutputNames",
      },
    },
    { additionalProperties: s.json() },
  );
