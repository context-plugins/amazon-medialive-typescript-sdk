import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProdBatchStartRequest = {
  /** List of channel IDs */
  channelIds?: string[];
  /** List of multiplex IDs */
  multiplexIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodBatchStartRequestSchema: Schema<ProdBatchStartRequest> = s.object<ProdBatchStartRequest>(
  {
    channelIds: s.optional(s.array(s.string())),
    multiplexIds: s.optional(s.array(s.string())),
    _keysMap: {
      channelIds: "ChannelIds",
      multiplexIds: "MultiplexIds",
    },
  },
  { additionalProperties: s.json() },
);
