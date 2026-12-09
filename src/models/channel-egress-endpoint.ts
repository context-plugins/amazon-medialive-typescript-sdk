import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ChannelEgressEndpoint = {
  /** Public IP of where a channel's output comes from */
  sourceIp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelEgressEndpointSchema: Schema<ChannelEgressEndpoint> = s.object<ChannelEgressEndpoint>(
  {
    sourceIp: s.optional(s.string()),
    _keysMap: {
      sourceIp: "SourceIp",
    },
  },
  { additionalProperties: s.json() },
);
