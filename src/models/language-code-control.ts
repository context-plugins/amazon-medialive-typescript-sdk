import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choosing followInput will cause the ISO 639 language code of the output to follow the ISO 639
 * language code of the input. The languageCode will be used when useConfigured is set, or when
 * followInput is selected but there is no ISO 639 language code specified by the input.
 */
export const LanguageCodeControl = {
  FollowInput: "FOLLOW_INPUT",
  UseConfigured: "USE_CONFIGURED",
} as const;
export type LanguageCodeControl =
  | (typeof LanguageCodeControl)[keyof typeof LanguageCodeControl]
  | (string & {});

export const languageCodeControlSchema: EnumSchema<LanguageCodeControl> =
  s.enumOf<LanguageCodeControl>(LanguageCodeControl);
