import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MultiplexSettings = {
  /** Maximum video buffer delay in milliseconds. */
  maximumVideoBufferDelayMilliseconds?: number;
  /** Transport stream bit rate. */
  transportStreamBitrate: number;
  /** Transport stream ID. */
  transportStreamId: number;
  /** Transport stream reserved bit rate. */
  transportStreamReservedBitrate?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiplexSettingsSchema: Schema<MultiplexSettings> = s.object<MultiplexSettings>(
  {
    maximumVideoBufferDelayMilliseconds: s.optional(s.int()),
    transportStreamBitrate: s.int(),
    transportStreamId: s.int(),
    transportStreamReservedBitrate: s.optional(s.int()),
    _keysMap: {
      maximumVideoBufferDelayMilliseconds: "MaximumVideoBufferDelayMilliseconds",
      transportStreamBitrate: "TransportStreamBitrate",
      transportStreamId: "TransportStreamId",
      transportStreamReservedBitrate: "TransportStreamReservedBitrate",
    },
  },
  { additionalProperties: s.json() },
);
