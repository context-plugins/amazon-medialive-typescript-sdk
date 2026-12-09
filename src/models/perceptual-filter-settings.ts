import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { strengthSchema, type Strength } from "./strength.js";

export type PerceptualFilterSettings = {
  /**
   * Selects the perceptual noise filter strength. Strength 1 (perceptual lite) is the recommended
   * default and adds approximately 30% of an AVC encode of compute on the highest rendition.
   * Strength 2 adds approximately 60% of an AVC encode of compute and can introduce slight
   * softening on noisy content.
   */
  strength: Strength;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const perceptualFilterSettingsSchema: Schema<PerceptualFilterSettings> =
  s.object<PerceptualFilterSettings>(
    {
      strength: strengthSchema,
      _keysMap: {
        strength: "Strength",
      },
    },
    { additionalProperties: s.json() },
  );
