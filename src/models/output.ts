import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outputSettingsSchema, type OutputSettings } from "./output-settings.js";

export type Output = {
  /** The names of the AudioDescriptions used as audio sources for this output. */
  audioDescriptionNames?: string[];
  /** The names of the CaptionDescriptions used as caption sources for this output. */
  captionDescriptionNames?: string[];
  /** The name used to identify an output. */
  outputName?: string;
  outputSettings: OutputSettings;
  /** The name of the VideoDescription used as the source for this output. */
  videoDescriptionName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputSchema: Schema<Output> = s.object<Output>(
  {
    audioDescriptionNames: s.optional(s.array(s.string())),
    captionDescriptionNames: s.optional(s.array(s.string())),
    outputName: s.optional(s.string()),
    outputSettings: outputSettingsSchema,
    videoDescriptionName: s.optional(s.string()),
    _keysMap: {
      audioDescriptionNames: "AudioDescriptionNames",
      captionDescriptionNames: "CaptionDescriptionNames",
      outputName: "OutputName",
      outputSettings: "OutputSettings",
      videoDescriptionName: "VideoDescriptionName",
    },
  },
  { additionalProperties: s.json() },
);
