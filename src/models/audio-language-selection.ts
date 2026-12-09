import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { languageSelectionPolicySchema, type LanguageSelectionPolicy } from "./language-selection-policy.js";

export type AudioLanguageSelection = {
  /** Selects a specific three-letter language code from within an audio source. */
  languageCode: string;
  /**
   * When set to "strict", the transport stream demux strictly identifies audio streams by their
   * language descriptor. If a PMT update occurs such that an audio stream matching the initially
   * selected language is no longer present then mute will be encoded until the language returns. If
   * "loose", then on a PMT update the demux will choose another audio stream in the program with
   * the same stream type if it can't find one with the same language.
   */
  languageSelectionPolicy?: LanguageSelectionPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioLanguageSelectionSchema: Schema<AudioLanguageSelection> = s.object<AudioLanguageSelection>(
  {
    languageCode: s.string(),
    languageSelectionPolicy: s.optional(s.lazy(() => languageSelectionPolicySchema)),
    _keysMap: {
      languageCode: "LanguageCode",
      languageSelectionPolicy: "LanguageSelectionPolicy",
    },
  },
  { additionalProperties: s.json() },
);
