import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The channel class that you wish to update this channel to use. */
export const ChannelClassProdChannelsChannelClassRequest = {
  Standard: "STANDARD",
  SinglePipeline: "SINGLE_PIPELINE",
} as const;
export type ChannelClassProdChannelsChannelClassRequest =
  | (typeof ChannelClassProdChannelsChannelClassRequest)[keyof typeof ChannelClassProdChannelsChannelClassRequest]
  | (string & {});

export const channelClassProdChannelsChannelClassRequestSchema: EnumSchema<ChannelClassProdChannelsChannelClassRequest> =
  s.enumOf<ChannelClassProdChannelsChannelClassRequest>(ChannelClassProdChannelsChannelClassRequest);
