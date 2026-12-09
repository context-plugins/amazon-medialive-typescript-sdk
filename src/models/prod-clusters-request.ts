import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clusterNetworkSettingsCreateRequestSchema,
  type ClusterNetworkSettingsCreateRequest,
} from "./cluster-network-settings-create-request.js";
import {
  clusterTypeProdClustersRequestSchema,
  type ClusterTypeProdClustersRequest,
} from "./cluster-type-prod-clusters-request.js";

export type ProdClustersRequest = {
  /**
   * Specify a type. All the Nodes that you later add to this Cluster must be this type of hardware.
   * One Cluster instance can't contain different hardware types. You won't be able to change this
   * parameter after you create the Cluster.
   */
  clusterType?: ClusterTypeProdClustersRequest;
  /**
   * The ARN of the IAM role for the Node in this Cluster. The role must include all the operations
   * that you expect these Node to perform. If necessary, create a role in IAM, then attach it here.
   */
  instanceRoleArn?: string;
  /**
   * Specify a name that is unique in the AWS account. We recommend that you assign a name that
   * hints at the types of Nodes in the Cluster. Names are case-sensitive.
   */
  name?: string;
  networkSettings?: ClusterNetworkSettingsCreateRequest;
  /** The unique ID of the request. */
  requestId?: string;
  /** A collection of key-value pairs. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodClustersRequestSchema: Schema<ProdClustersRequest> = s.object<ProdClustersRequest>(
  {
    clusterType: s.optional(s.lazy(() => clusterTypeProdClustersRequestSchema)),
    instanceRoleArn: s.optional(s.string()),
    name: s.optional(s.string()),
    networkSettings: s.optional(s.lazy(() => clusterNetworkSettingsCreateRequestSchema)),
    requestId: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      clusterType: "ClusterType",
      instanceRoleArn: "InstanceRoleArn",
      name: "Name",
      networkSettings: "NetworkSettings",
      requestId: "RequestId",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
