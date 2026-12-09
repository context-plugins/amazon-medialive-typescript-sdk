import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MultiplexStatmuxVideoSettings = {
  /** Maximum statmux bitrate. */
  maximumBitrate?: number;
  /** Minimum statmux bitrate. */
  minimumBitrate?: number;
  /**
   * The purpose of the priority is to use a combination of the\nmultiplex rate control algorithm
   * and the QVBR capability of the\nencoder to prioritize the video quality of some channels in
   * a\nmultiplex over others. Channels that have a higher priority will\nget higher video quality
   * at the expense of the video quality of\nother channels in the multiplex with lower priority.
   */
  priority?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiplexStatmuxVideoSettingsSchema: Schema<MultiplexStatmuxVideoSettings> =
  s.object<MultiplexStatmuxVideoSettings>(
    {
      maximumBitrate: s.optional(s.int()),
      minimumBitrate: s.optional(s.int()),
      priority: s.optional(s.int()),
      _keysMap: {
        maximumBitrate: "MaximumBitrate",
        minimumBitrate: "MinimumBitrate",
        priority: "Priority",
      },
    },
    { additionalProperties: s.json() },
  );
