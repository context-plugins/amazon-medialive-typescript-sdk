import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterNetworkSettingsSchema, type ClusterNetworkSettings } from "./cluster-network-settings.js";
import { clusterTypeSchema, type ClusterType } from "./cluster-type.js";
import { stateCreatingActiveSchema, type StateCreatingActive } from "./state-creating-active.js";

export type DescribeClusterResponse = {
  /** The ARN of this Cluster. It is automatically assigned when the Cluster is created. */
  arn?: string;
  channelIds?: string[];
  /** The hardware type for the Cluster */
  clusterType?: ClusterType;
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

export const describeClusterResponseSchema: Schema<DescribeClusterResponse> =
  s.object<DescribeClusterResponse>(
    {
      arn: s.optional(s.string()),
      channelIds: s.optional(s.array(s.string())),
      clusterType: s.optional(s.lazy(() => clusterTypeSchema)),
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
