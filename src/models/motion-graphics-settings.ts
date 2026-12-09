import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MotionGraphicsSettings = {
  htmlMotionGraphicsSettings?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const motionGraphicsSettingsSchema: Schema<MotionGraphicsSettings> = s.object<MotionGraphicsSettings>(
  {
    htmlMotionGraphicsSettings: s.optional(s.record(s.string(), s.unknown())),
    _keysMap: {
      htmlMotionGraphicsSettings: "HtmlMotionGraphicsSettings",
    },
  },
  { additionalProperties: s.json() },
);
