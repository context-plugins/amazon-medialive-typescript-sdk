import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelSchema, type Channel } from "./channel.js";

export type CreateChannelResponse = {
  channel?: Channel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createChannelResponseSchema: Schema<CreateChannelResponse> = s.object<CreateChannelResponse>(
  {
    channel: s.optional(s.lazy(() => channelSchema)),
    _keysMap: {
      channel: "Channel",
    },
  },
  { additionalProperties: s.json() },
);
