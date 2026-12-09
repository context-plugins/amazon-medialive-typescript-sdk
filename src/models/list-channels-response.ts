import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelSummarySchema, type ChannelSummary } from "./channel-summary.js";

export type ListChannelsResponse = {
  channels?: ChannelSummary[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listChannelsResponseSchema: Schema<ListChannelsResponse> = s.object<ListChannelsResponse>(
  {
    channels: s.optional(s.array(s.lazy(() => channelSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      channels: "Channels",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
