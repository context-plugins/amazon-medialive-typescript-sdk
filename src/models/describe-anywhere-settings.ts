import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeAnywhereSettings = {
  /** The ID of the channel placement group for the channel. */
  channelPlacementGroupId?: string;
  /** The ID of the cluster for the channel. */
  clusterId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAnywhereSettingsSchema: Schema<DescribeAnywhereSettings> =
  s.object<DescribeAnywhereSettings>(
    {
      channelPlacementGroupId: s.optional(s.string()),
      clusterId: s.optional(s.string()),
      _keysMap: {
        channelPlacementGroupId: "ChannelPlacementGroupId",
        clusterId: "ClusterId",
      },
    },
    { additionalProperties: s.json() },
  );
