import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linkedChannelTypeSchema, type LinkedChannelType } from "./linked-channel-type.js";

export type DescribeFollowerChannelSettings = {
  /** Specifies this as a follower channel */
  linkedChannelType?: LinkedChannelType;
  /** The ARN of the primary channel this channel follows */
  primaryChannelArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFollowerChannelSettingsSchema: Schema<DescribeFollowerChannelSettings> =
  s.object<DescribeFollowerChannelSettings>(
    {
      linkedChannelType: s.optional(s.lazy(() => linkedChannelTypeSchema)),
      primaryChannelArn: s.optional(s.string()),
      _keysMap: {
        linkedChannelType: "LinkedChannelType",
        primaryChannelArn: "PrimaryChannelArn",
      },
    },
    { additionalProperties: s.json() },
  );
