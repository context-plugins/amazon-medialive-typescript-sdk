import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelClassProdChannelsChannelClassRequestSchema,
  type ChannelClassProdChannelsChannelClassRequest,
} from "./channel-class-prod-channels-channel-class-request.js";
import { outputDestinationSchema, type OutputDestination } from "./output-destination.js";

export type ProdChannelsChannelClassRequest = {
  /** The channel class that you wish to update this channel to use. */
  channelClass: ChannelClassProdChannelsChannelClassRequest;
  /** A list of output destinations for this channel. */
  destinations?: OutputDestination[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodChannelsChannelClassRequestSchema: Schema<ProdChannelsChannelClassRequest> =
  s.object<ProdChannelsChannelClassRequest>(
    {
      channelClass: channelClassProdChannelsChannelClassRequestSchema,
      destinations: s.optional(s.array(s.lazy(() => outputDestinationSchema))),
      _keysMap: {
        channelClass: "ChannelClass",
        destinations: "Destinations",
      },
    },
    { additionalProperties: s.json() },
  );
