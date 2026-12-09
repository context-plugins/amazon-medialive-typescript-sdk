import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FrameCaptureOutputSettings = {
  /**
   * Required if the output group contains more than one output. This modifier forms part of the
   * output file name.
   */
  nameModifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const frameCaptureOutputSettingsSchema: Schema<FrameCaptureOutputSettings> =
  s.object<FrameCaptureOutputSettings>(
    {
      nameModifier: s.optional(s.string()),
      _keysMap: {
        nameModifier: "NameModifier",
      },
    },
    { additionalProperties: s.json() },
  );
