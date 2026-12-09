import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify a type. All the Nodes that you later add to this Cluster must be this type of hardware.
 * One Cluster instance can't contain different hardware types. You won't be able to change this
 * parameter after you create the Cluster.
 */
export const ClusterTypeProdClustersRequest = {
  OnPremises: "ON_PREMISES",
} as const;
export type ClusterTypeProdClustersRequest =
  | (typeof ClusterTypeProdClustersRequest)[keyof typeof ClusterTypeProdClustersRequest]
  | (string & {});

export const clusterTypeProdClustersRequestSchema: EnumSchema<ClusterTypeProdClustersRequest> =
  s.enumOf<ClusterTypeProdClustersRequest>(ClusterTypeProdClustersRequest);
