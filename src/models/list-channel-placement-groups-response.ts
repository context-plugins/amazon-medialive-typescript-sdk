import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  describeChannelPlacementGroupSummarySchema,
  type DescribeChannelPlacementGroupSummary,
} from "./describe-channel-placement-group-summary.js";

export type ListChannelPlacementGroupsResponse = {
  /** An array of ChannelPlacementGroups that exist in the Cluster. */
  channelPlacementGroups?: DescribeChannelPlacementGroupSummary[];
  /** Token for the next result. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listChannelPlacementGroupsResponseSchema: Schema<ListChannelPlacementGroupsResponse> =
  s.object<ListChannelPlacementGroupsResponse>(
    {
      channelPlacementGroups: s.optional(s.array(s.lazy(() => describeChannelPlacementGroupSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        channelPlacementGroups: "ChannelPlacementGroups",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
