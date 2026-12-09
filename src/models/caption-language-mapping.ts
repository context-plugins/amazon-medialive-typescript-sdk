import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CaptionLanguageMapping = {
  /**
   * The closed caption channel being described by this CaptionLanguageMapping. Each channel mapping
   * must have a unique channel number (maximum of 4)
   */
  captionChannel: number;
  /** Three character ISO 639-2 language code (see http://www.loc.gov/standards/iso639-2) */
  languageCode: string;
  /** Textual description of language */
  languageDescription: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const captionLanguageMappingSchema: Schema<CaptionLanguageMapping> = s.object<CaptionLanguageMapping>(
  {
    captionChannel: s.int(),
    languageCode: s.string(),
    languageDescription: s.string(),
    _keysMap: {
      captionChannel: "CaptionChannel",
      languageCode: "LanguageCode",
      languageDescription: "LanguageDescription",
    },
  },
  { additionalProperties: s.json() },
);
