import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CmafIngestOutputSettings = {
  /**
   * String concatenated to the end of the destination filename. Required for multiple outputs of
   * the same type.
   */
  nameModifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cmafIngestOutputSettingsSchema: Schema<CmafIngestOutputSettings> =
  s.object<CmafIngestOutputSettings>(
    {
      nameModifier: s.optional(s.string()),
      _keysMap: {
        nameModifier: "NameModifier",
      },
    },
    { additionalProperties: s.json() },
  );
