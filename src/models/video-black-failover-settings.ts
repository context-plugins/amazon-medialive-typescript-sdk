import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VideoBlackFailoverSettings = {
  /**
   * A value used in calculating the threshold below which MediaLive considers a pixel to be
   * 'black'. For the input to be considered black, every pixel in a frame must be below this
   * threshold. The threshold is calculated as a percentage (expressed as a decimal) of white.
   * Therefore .1 means 10% white (or 90% black). Note how the formula works for any color depth.
   * For example, if you set this field to 0.1 in 10-bit color depth: (1023*0.1=102.3), which means
   * a pixel value of 102 or less is 'black'. If you set this field to .1 in an 8-bit color depth:
   * (255*0.1=25.5), which means a pixel value of 25 or
   */
  blackDetectThreshold?: number;
  /**
   * The amount of time (in milliseconds) that the active input must be black before automatic input
   * failover occurs.
   */
  videoBlackThresholdMsec?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoBlackFailoverSettingsSchema: Schema<VideoBlackFailoverSettings> =
  s.object<VideoBlackFailoverSettings>(
    {
      blackDetectThreshold: s.optional(s.float64()),
      videoBlackThresholdMsec: s.optional(s.int()),
      _keysMap: {
        blackDetectThreshold: "BlackDetectThreshold",
        videoBlackThresholdMsec: "VideoBlackThresholdMsec",
      },
    },
    { additionalProperties: s.json() },
  );
