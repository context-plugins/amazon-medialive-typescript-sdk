import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelSchema, type Channel } from "./channel.js";

export type UpdateChannelClassResponse = {
  channel?: Channel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateChannelClassResponseSchema: Schema<UpdateChannelClassResponse> =
  s.object<UpdateChannelClassResponse>(
    {
      channel: s.optional(s.lazy(() => channelSchema)),
      _keysMap: {
        channel: "Channel",
      },
    },
    { additionalProperties: s.json() },
  );
