import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterNetworkSettingsSchema, type ClusterNetworkSettings } from "./cluster-network-settings.js";
import {
  clusterTypeDescribeClusterSummarySchema,
  type ClusterTypeDescribeClusterSummary,
} from "./cluster-type-describe-cluster-summary.js";
import { stateCreatingActiveSchema, type StateCreatingActive } from "./state-creating-active.js";

export type DescribeClusterSummary = {
  /** The ARN of this Cluster. It is automatically assigned when the Cluster is created. */
  arn?: string;
  /**
   * An array of the IDs of the Channels that are associated with this Cluster. One Channel is
   * associated with the Cluster as follows: A Channel belongs to a ChannelPlacementGroup. A
   * ChannelPlacementGroup is attached to a Node. A Node belongs to a Cluster.
   */
  channelIds?: string[];
  /** The hardware type for the Cluster. */
  clusterType?: ClusterTypeDescribeClusterSummary;
  /**
   * The ID of the Cluster. Unique in the AWS account. The ID is the resource-id portion of the ARN.
   */
  id?: string;
  /**
   * The ARN of the IAM role for the Node in this Cluster. Any Nodes that are associated with this
   * Cluster assume this role. The role gives permissions to the operations that you expect these
   * Node to perform.
   */
  instanceRoleArn?: string;
  /** The name that you specified for the Cluster. */
  name?: string;
  networkSettings?: ClusterNetworkSettings;
  /** The current state of the Cluster. */
  state?: StateCreatingActive;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeClusterSummarySchema: Schema<DescribeClusterSummary> = s.object<DescribeClusterSummary>(
  {
    arn: s.optional(s.string()),
    channelIds: s.optional(s.array(s.string())),
    clusterType: s.optional(s.lazy(() => clusterTypeDescribeClusterSummarySchema)),
    id: s.optional(s.string()),
    instanceRoleArn: s.optional(s.string()),
    name: s.optional(s.string()),
    networkSettings: s.optional(s.lazy(() => clusterNetworkSettingsSchema)),
    state: s.optional(s.lazy(() => stateCreatingActiveSchema)),
    _keysMap: {
      arn: "Arn",
      channelIds: "ChannelIds",
      clusterType: "ClusterType",
      id: "Id",
      instanceRoleArn: "InstanceRoleArn",
      name: "Name",
      networkSettings: "NetworkSettings",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
