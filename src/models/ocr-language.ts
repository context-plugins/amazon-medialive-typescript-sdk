import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If you will configure a WebVTT caption description that references this caption selector, use
 * this field to provide the language to consider when translating the image-based source to text.
 */
export const OcrLanguage = {
  Deu: "DEU",
  Eng: "ENG",
  Fra: "FRA",
  Nld: "NLD",
  Por: "POR",
  Spa: "SPA",
} as const;
export type OcrLanguage = (typeof OcrLanguage)[keyof typeof OcrLanguage] | (string & {});

export const ocrLanguageSchema: EnumSchema<OcrLanguage> = s.enumOf<OcrLanguage>(OcrLanguage);
