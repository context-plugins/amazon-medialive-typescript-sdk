import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to "strict", the transport stream demux strictly identifies audio streams by their
 * language descriptor. If a PMT update occurs such that an audio stream matching the initially
 * selected language is no longer present then mute will be encoded until the language returns. If
 * "loose", then on a PMT update the demux will choose another audio stream in the program with the
 * same stream type if it can't find one with the same language.
 */
export const LanguageSelectionPolicy = {
  Loose: "LOOSE",
  Strict: "STRICT",
} as const;
export type LanguageSelectionPolicy =
  | (typeof LanguageSelectionPolicy)[keyof typeof LanguageSelectionPolicy]
  | (string & {});

export const languageSelectionPolicySchema: EnumSchema<LanguageSelectionPolicy> =
  s.enumOf<LanguageSelectionPolicy>(LanguageSelectionPolicy);
