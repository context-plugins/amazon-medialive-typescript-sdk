import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AudioFeedInput = {
  /**
   * The name of the audio selector in the channel that will be sent to the Elemental Inference feed
   * input.
   */
  audioSelectorName?: string;
  /**
   * The name of the feed input on the Elemental Inference feed that will receive the audio from the
   * specified audio selector.
   */
  feedInput?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioFeedInputSchema: Schema<AudioFeedInput> = s.object<AudioFeedInput>(
  {
    audioSelectorName: s.optional(s.string()),
    feedInput: s.optional(s.string()),
    _keysMap: {
      audioSelectorName: "AudioSelectorName",
      feedInput: "FeedInput",
    },
  },
  { additionalProperties: s.json() },
);
