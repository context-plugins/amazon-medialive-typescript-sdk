import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nielsenId3BehaviorSchema, type NielsenId3Behavior } from "./nielsen-id3-behavior.js";
import {
  timedMetadataBehaviorVariantKoncacSchema,
  type TimedMetadataBehaviorVariantKoncac,
} from "./timed-metadata-behavior-variant-koncac.js";

export type Fmp4HlsSettings = {
  /**
   * List all the audio groups that are used with the video output stream. Input all the audio
   * GROUP-IDs that are associated to the video, separate by ','.
   */
  audioRenditionSets?: string;
  /**
   * If set to passthrough, Nielsen inaudible tones for media tracking will be detected in the input
   * audio and an equivalent ID3 tag will be inserted in the output.
   */
  nielsenId3Behavior?: NielsenId3Behavior;
  /**
   * Set to PASSTHROUGH to enable ID3 metadata insertion. To include metadata, you configure other
   * parameters in the output group or individual outputs, or you add an ID3 action to the channel
   * schedule.
   */
  timedMetadataBehavior?: TimedMetadataBehaviorVariantKoncac;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fmp4HlsSettingsSchema: Schema<Fmp4HlsSettings> = s.object<Fmp4HlsSettings>(
  {
    audioRenditionSets: s.optional(s.string()),
    nielsenId3Behavior: s.optional(s.lazy(() => nielsenId3BehaviorSchema)),
    timedMetadataBehavior: s.optional(s.lazy(() => timedMetadataBehaviorVariantKoncacSchema)),
    _keysMap: {
      audioRenditionSets: "AudioRenditionSets",
      nielsenId3Behavior: "NielsenId3Behavior",
      timedMetadataBehavior: "TimedMetadataBehavior",
    },
  },
  { additionalProperties: s.json() },
);
