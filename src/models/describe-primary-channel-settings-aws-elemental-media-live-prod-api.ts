import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linkedChannelTypeVariantNbyxotSchema,
  type LinkedChannelTypeVariantNbyxot,
} from "./linked-channel-type-variant-nbyxot.js";

export type DescribePrimaryChannelSettingsAwsElementalMediaLiveProdApi = {
  /** The ARNs of the following channels for this primary channel */
  followingChannelArns?: string[];
  /** Specifies this as a primary channel */
  linkedChannelType?: LinkedChannelTypeVariantNbyxot;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePrimaryChannelSettingsAwsElementalMediaLiveProdApiSchema: Schema<DescribePrimaryChannelSettingsAwsElementalMediaLiveProdApi> =
  s.object<DescribePrimaryChannelSettingsAwsElementalMediaLiveProdApi>(
    {
      followingChannelArns: s.optional(s.array(s.string())),
      linkedChannelType: s.optional(s.lazy(() => linkedChannelTypeVariantNbyxotSchema)),
      _keysMap: {
        followingChannelArns: "FollowingChannelArns",
        linkedChannelType: "LinkedChannelType",
      },
    },
    { additionalProperties: s.json() },
  );
