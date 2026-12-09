import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MultiplexSettingsSummary = {
  /** Transport stream bit rate. */
  transportStreamBitrate?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiplexSettingsSummarySchema: Schema<MultiplexSettingsSummary> =
  s.object<MultiplexSettingsSummary>(
    {
      transportStreamBitrate: s.optional(s.int()),
      _keysMap: {
        transportStreamBitrate: "TransportStreamBitrate",
      },
    },
    { additionalProperties: s.json() },
  );
