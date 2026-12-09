import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The hardware type for the Cluster. */
export const ClusterTypeDescribeClusterSummary = {
  OnPremises: "ON_PREMISES",
} as const;
export type ClusterTypeDescribeClusterSummary =
  | (typeof ClusterTypeDescribeClusterSummary)[keyof typeof ClusterTypeDescribeClusterSummary]
  | (string & {});

export const clusterTypeDescribeClusterSummarySchema: EnumSchema<ClusterTypeDescribeClusterSummary> =
  s.enumOf<ClusterTypeDescribeClusterSummary>(ClusterTypeDescribeClusterSummary);
