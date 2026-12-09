import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies this as a follower channel */
export const LinkedChannelType = {
  FollowingChannel: "FOLLOWING_CHANNEL",
  PrimaryChannel: "PRIMARY_CHANNEL",
} as const;
export type LinkedChannelType = (typeof LinkedChannelType)[keyof typeof LinkedChannelType] | (string & {});

export const linkedChannelTypeSchema: EnumSchema<LinkedChannelType> =
  s.enumOf<LinkedChannelType>(LinkedChannelType);
