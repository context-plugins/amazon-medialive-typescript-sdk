import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateThumbnailConfigurationSchema,
  type StateThumbnailConfiguration,
} from "./state-thumbnail-configuration.js";

export type ThumbnailConfiguration = {
  /**
   * Enables the thumbnail feature. The feature generates thumbnails of the incoming video in each
   * pipeline in the channel. AUTO turns the feature on, DISABLE turns the feature off.
   */
  state: StateThumbnailConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thumbnailConfigurationSchema: Schema<ThumbnailConfiguration> = s.object<ThumbnailConfiguration>(
  {
    state: stateThumbnailConfigurationSchema,
    _keysMap: {
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
