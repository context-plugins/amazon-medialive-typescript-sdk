import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioSelectorSettingsSchema, type AudioSelectorSettings } from "./audio-selector-settings.js";

export type AudioSelector = {
  /**
   * The name of this AudioSelector. AudioDescriptions will use this name to uniquely identify this
   * Selector. Selector names should be unique per input.
   */
  name: string;
  selectorSettings?: AudioSelectorSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioSelectorSchema: Schema<AudioSelector> = s.object<AudioSelector>(
  {
    name: s.string(),
    selectorSettings: s.optional(s.lazy(() => audioSelectorSettingsSchema)),
    _keysMap: {
      name: "Name",
      selectorSettings: "SelectorSettings",
    },
  },
  { additionalProperties: s.json() },
);
