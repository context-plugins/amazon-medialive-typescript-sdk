import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  describeFollowerChannelSettingsSchema,
  type DescribeFollowerChannelSettings,
} from "./describe-follower-channel-settings.js";
import {
  describePrimaryChannelSettingsSchema,
  type DescribePrimaryChannelSettings,
} from "./describe-primary-channel-settings.js";

export type DescribeLinkedChannelSettings = {
  followerChannelSettings?: DescribeFollowerChannelSettings;
  primaryChannelSettings?: DescribePrimaryChannelSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLinkedChannelSettingsSchema: Schema<DescribeLinkedChannelSettings> =
  s.object<DescribeLinkedChannelSettings>(
    {
      followerChannelSettings: s.optional(s.lazy(() => describeFollowerChannelSettingsSchema)),
      primaryChannelSettings: s.optional(s.lazy(() => describePrimaryChannelSettingsSchema)),
      _keysMap: {
        followerChannelSettings: "FollowerChannelSettings",
        primaryChannelSettings: "PrimaryChannelSettings",
      },
    },
    { additionalProperties: s.json() },
  );
