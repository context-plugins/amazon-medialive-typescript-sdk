import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAwsElementalMediaLiveChannelplacementgroupsApiSchema,
  type StateAwsElementalMediaLiveChannelplacementgroupsApi,
} from "./state-aws-elemental-media-live-channelplacementgroups-api.js";

export type DescribeChannelPlacementGroupResponse = {
  /**
   * The ARN of this ChannelPlacementGroup. It is automatically assigned when the
   * ChannelPlacementGroup is created.
   */
  arn?: string;
  /** Used in ListChannelPlacementGroupsResult */
  channels?: string[];
  /** The ID of the Cluster that the Node belongs to. */
  clusterId?: string;
  /**
   * The ID of the ChannelPlacementGroup. Unique in the AWS account. The ID is the resource-id
   * portion of the ARN.
   */
  id?: string;
  /** The name that you specified for the ChannelPlacementGroup. */
  name?: string;
  /**
   * An array with one item, which is the single Node that is associated with the
   * ChannelPlacementGroup.
   */
  nodes?: string[];
  /** The current state of the ChannelPlacementGroup. */
  state?: StateAwsElementalMediaLiveChannelplacementgroupsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeChannelPlacementGroupResponseSchema: Schema<DescribeChannelPlacementGroupResponse> =
  s.object<DescribeChannelPlacementGroupResponse>(
    {
      arn: s.optional(s.string()),
      channels: s.optional(s.array(s.string())),
      clusterId: s.optional(s.string()),
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      nodes: s.optional(s.array(s.string())),
      state: s.optional(s.lazy(() => stateAwsElementalMediaLiveChannelplacementgroupsApiSchema)),
      _keysMap: {
        arn: "Arn",
        channels: "Channels",
        clusterId: "ClusterId",
        id: "Id",
        name: "Name",
        nodes: "Nodes",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
