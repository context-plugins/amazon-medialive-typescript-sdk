import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { captionSelectorSettingsSchema, type CaptionSelectorSettings } from "./caption-selector-settings.js";

export type CaptionSelector = {
  /**
   * When specified this field indicates the three letter language code of the caption track to
   * extract from the source.
   */
  languageCode?: string;
  /**
   * Name identifier for a caption selector. This name is used to associate this caption selector
   * with one or more caption descriptions. Names must be unique within an event.
   */
  name: string;
  selectorSettings?: CaptionSelectorSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const captionSelectorSchema: Schema<CaptionSelector> = s.object<CaptionSelector>(
  {
    languageCode: s.optional(s.string()),
    name: s.string(),
    selectorSettings: s.optional(s.lazy(() => captionSelectorSettingsSchema)),
    _keysMap: {
      languageCode: "LanguageCode",
      name: "Name",
      selectorSettings: "SelectorSettings",
    },
  },
  { additionalProperties: s.json() },
);
