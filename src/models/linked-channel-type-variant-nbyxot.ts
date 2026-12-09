import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies this as a primary channel */
export const LinkedChannelTypeVariantNbyxot = {
  FollowingChannel: "FOLLOWING_CHANNEL",
  PrimaryChannel: "PRIMARY_CHANNEL",
} as const;
export type LinkedChannelTypeVariantNbyxot =
  | (typeof LinkedChannelTypeVariantNbyxot)[keyof typeof LinkedChannelTypeVariantNbyxot]
  | (string & {});

export const linkedChannelTypeVariantNbyxotSchema: EnumSchema<LinkedChannelTypeVariantNbyxot> =
  s.enumOf<LinkedChannelTypeVariantNbyxot>(LinkedChannelTypeVariantNbyxot);
