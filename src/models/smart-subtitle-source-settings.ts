import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  captionSynchronizationModeSchema,
  type CaptionSynchronizationMode,
} from "./caption-synchronization-mode.js";

export type SmartSubtitleSourceSettings = {
  /**
   * Controls whether MediaLive delays video to synchronize captions with audio and video output.
   */
  captionSynchronizationMode?: CaptionSynchronizationMode;
  /**
   * The name of the Elemental Inference feed output that supplies subtitle input into this caption
   * selector.
   */
  inferenceFeedOutput?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const smartSubtitleSourceSettingsSchema: Schema<SmartSubtitleSourceSettings> =
  s.object<SmartSubtitleSourceSettings>(
    {
      captionSynchronizationMode: s.optional(s.lazy(() => captionSynchronizationModeSchema)),
      inferenceFeedOutput: s.optional(s.string()),
      _keysMap: {
        captionSynchronizationMode: "CaptionSynchronizationMode",
        inferenceFeedOutput: "InferenceFeedOutput",
      },
    },
    { additionalProperties: s.json() },
  );
