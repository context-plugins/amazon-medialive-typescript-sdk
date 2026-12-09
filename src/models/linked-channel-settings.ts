import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { followerChannelSettingsSchema, type FollowerChannelSettings } from "./follower-channel-settings.js";
import { primaryChannelSettingsSchema, type PrimaryChannelSettings } from "./primary-channel-settings.js";

export type LinkedChannelSettings = {
  followerChannelSettings?: FollowerChannelSettings;
  primaryChannelSettings?: PrimaryChannelSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linkedChannelSettingsSchema: Schema<LinkedChannelSettings> = s.object<LinkedChannelSettings>(
  {
    followerChannelSettings: s.optional(s.lazy(() => followerChannelSettingsSchema)),
    primaryChannelSettings: s.optional(s.lazy(() => primaryChannelSettingsSchema)),
    _keysMap: {
      followerChannelSettings: "FollowerChannelSettings",
      primaryChannelSettings: "PrimaryChannelSettings",
    },
  },
  { additionalProperties: s.json() },
);
