import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CmafIngestCaptionLanguageMapping = {
  /** A number for the channel for this caption, 1 to 4. */
  captionChannel: number;
  /**
   * Language code for the language of the caption in this channel. For example, ger/deu. See
   * http://www.loc.gov/standards/iso639-2
   */
  languageCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cmafIngestCaptionLanguageMappingSchema: Schema<CmafIngestCaptionLanguageMapping> =
  s.object<CmafIngestCaptionLanguageMapping>(
    {
      captionChannel: s.int(),
      languageCode: s.string(),
      _keysMap: {
        captionChannel: "CaptionChannel",
        languageCode: "LanguageCode",
      },
    },
    { additionalProperties: s.json() },
  );
