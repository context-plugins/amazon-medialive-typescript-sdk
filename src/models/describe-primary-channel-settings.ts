import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linkedChannelTypeDescribePrimaryChannelSettingsSchema,
  type LinkedChannelTypeDescribePrimaryChannelSettings,
} from "./linked-channel-type-describe-primary-channel-settings.js";

export type DescribePrimaryChannelSettings = {
  /** The ARNs of the following channels for this primary channel */
  followingChannelArns?: string[];
  /** Specifies this as a primary channel */
  linkedChannelType?: LinkedChannelTypeDescribePrimaryChannelSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePrimaryChannelSettingsSchema: Schema<DescribePrimaryChannelSettings> =
  s.object<DescribePrimaryChannelSettings>(
    {
      followingChannelArns: s.optional(s.array(s.string())),
      linkedChannelType: s.optional(s.lazy(() => linkedChannelTypeDescribePrimaryChannelSettingsSchema)),
      _keysMap: {
        followingChannelArns: "FollowingChannelArns",
        linkedChannelType: "LinkedChannelType",
      },
    },
    { additionalProperties: s.json() },
  );
