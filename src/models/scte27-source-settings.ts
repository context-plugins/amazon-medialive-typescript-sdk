import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ocrLanguageSchema, type OcrLanguage } from "./ocr-language.js";

export type Scte27SourceSettings = {
  /**
   * If you will configure a WebVTT caption description that references this caption selector, use
   * this field to provide the language to consider when translating the image-based source to text.
   */
  ocrLanguage?: OcrLanguage;
  /**
   * The pid field is used in conjunction with the caption selector languageCode field as follows: -
   * Specify PID and Language: Extracts captions from that PID; the language is "informational". -
   * Specify PID and omit Language: Extracts the specified PID. - Omit PID and specify Language:
   * Extracts the specified language, whichever PID that happens to be. - Omit PID and omit
   * Language: Valid only if source is DVB-Sub that is being passed through; all languages will be
   * passed through.
   */
  pid?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scte27SourceSettingsSchema: Schema<Scte27SourceSettings> = s.object<Scte27SourceSettings>(
  {
    ocrLanguage: s.optional(s.lazy(() => ocrLanguageSchema)),
    pid: s.optional(s.int()),
    _keysMap: {
      ocrLanguage: "OcrLanguage",
      pid: "Pid",
    },
  },
  { additionalProperties: s.json() },
);
