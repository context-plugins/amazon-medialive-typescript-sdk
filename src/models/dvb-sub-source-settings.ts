import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ocrLanguageSchema, type OcrLanguage } from "./ocr-language.js";

export type DvbSubSourceSettings = {
  /**
   * If you will configure a WebVTT caption description that references this caption selector, use
   * this field to provide the language to consider when translating the image-based source to text.
   */
  ocrLanguage?: OcrLanguage;
  /**
   * When using DVB-Sub with Burn-In or SMPTE-TT, use this PID for the source content. Unused for
   * DVB-Sub passthrough. All DVB-Sub content is passed through, regardless of selectors.
   */
  pid?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dvbSubSourceSettingsSchema: Schema<DvbSubSourceSettings> = s.object<DvbSubSourceSettings>(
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
