import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies this as a primary channel */
export const LinkedChannelTypeDescribePrimaryChannelSettings = {
  FollowingChannel: "FOLLOWING_CHANNEL",
  PrimaryChannel: "PRIMARY_CHANNEL",
} as const;
export type LinkedChannelTypeDescribePrimaryChannelSettings =
  | (typeof LinkedChannelTypeDescribePrimaryChannelSettings)[keyof typeof LinkedChannelTypeDescribePrimaryChannelSettings]
  | (string & {});

export const linkedChannelTypeDescribePrimaryChannelSettingsSchema: EnumSchema<LinkedChannelTypeDescribePrimaryChannelSettings> =
  s.enumOf<LinkedChannelTypeDescribePrimaryChannelSettings>(LinkedChannelTypeDescribePrimaryChannelSettings);
