import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProdBatchDeleteRequest = {
  /** List of channel IDs */
  channelIds?: string[];
  /** List of input IDs */
  inputIds?: string[];
  /** List of input security group IDs */
  inputSecurityGroupIds?: string[];
  /** List of multiplex IDs */
  multiplexIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodBatchDeleteRequestSchema: Schema<ProdBatchDeleteRequest> = s.object<ProdBatchDeleteRequest>(
  {
    channelIds: s.optional(s.array(s.string())),
    inputIds: s.optional(s.array(s.string())),
    inputSecurityGroupIds: s.optional(s.array(s.string())),
    multiplexIds: s.optional(s.array(s.string())),
    _keysMap: {
      channelIds: "ChannelIds",
      inputIds: "InputIds",
      inputSecurityGroupIds: "InputSecurityGroupIds",
      multiplexIds: "MultiplexIds",
    },
  },
  { additionalProperties: s.json() },
);
