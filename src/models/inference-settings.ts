import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioFeedInputSchema, type AudioFeedInput } from "./audio-feed-input.js";
import { enrichmentMethodSchema, type EnrichmentMethod } from "./enrichment-method.js";

export type InferenceSettings = {
  /**
   * The ARN of the feed resource that is associated with this channel. The feed is a resource in
   * the Elemental Inference service.
   */
  feedArn?: string;
  /**
   * A list of audio feed inputs that map audio selectors in the channel to feed inputs on the
   * associated Elemental Inference feed.
   */
  audioFeedInputs?: AudioFeedInput[];
  /**
   * The set of Contextual Metadata Enrichment methods enabled for this channel. Each method
   * represents a specific way the channel will use the inference feed to augment its output with
   * contextual metadata. An empty array (or omitting the field) disables enrichment. Order is not
   * significant; duplicate values are not permitted.
   */
  enrichmentMethods?: EnrichmentMethod[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inferenceSettingsSchema: Schema<InferenceSettings> = s.object<InferenceSettings>(
  {
    feedArn: s.optional(s.string()),
    audioFeedInputs: s.optional(s.array(s.lazy(() => audioFeedInputSchema))),
    enrichmentMethods: s.optional(s.array(s.lazy(() => enrichmentMethodSchema))),
    _keysMap: {
      feedArn: "FeedArn",
      audioFeedInputs: "AudioFeedInputs",
      enrichmentMethods: "EnrichmentMethods",
    },
  },
  { additionalProperties: s.json() },
);
