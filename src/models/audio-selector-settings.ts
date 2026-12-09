import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  audioHlsRenditionSelectionSchema,
  type AudioHlsRenditionSelection,
} from "./audio-hls-rendition-selection.js";
import { audioLanguageSelectionSchema, type AudioLanguageSelection } from "./audio-language-selection.js";
import { audioPidSelectionSchema, type AudioPidSelection } from "./audio-pid-selection.js";
import { audioTrackSelectionSchema, type AudioTrackSelection } from "./audio-track-selection.js";

export type AudioSelectorSettings = {
  audioHlsRenditionSelection?: AudioHlsRenditionSelection;
  audioLanguageSelection?: AudioLanguageSelection;
  audioPidSelection?: AudioPidSelection;
  audioTrackSelection?: AudioTrackSelection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioSelectorSettingsSchema: Schema<AudioSelectorSettings> = s.object<AudioSelectorSettings>(
  {
    audioHlsRenditionSelection: s.optional(s.lazy(() => audioHlsRenditionSelectionSchema)),
    audioLanguageSelection: s.optional(s.lazy(() => audioLanguageSelectionSchema)),
    audioPidSelection: s.optional(s.lazy(() => audioPidSelectionSchema)),
    audioTrackSelection: s.optional(s.lazy(() => audioTrackSelectionSchema)),
    _keysMap: {
      audioHlsRenditionSelection: "AudioHlsRenditionSelection",
      audioLanguageSelection: "AudioLanguageSelection",
      audioPidSelection: "AudioPidSelection",
      audioTrackSelection: "AudioTrackSelection",
    },
  },
  { additionalProperties: s.json() },
);
