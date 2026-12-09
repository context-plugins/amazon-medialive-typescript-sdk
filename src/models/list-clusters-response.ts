import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { describeClusterSummarySchema, type DescribeClusterSummary } from "./describe-cluster-summary.js";

export type ListClustersResponse = {
  /** A list of the Clusters that exist in your AWS account. */
  clusters?: DescribeClusterSummary[];
  /** Token for the next result. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listClustersResponseSchema: Schema<ListClustersResponse> = s.object<ListClustersResponse>(
  {
    clusters: s.optional(s.array(s.lazy(() => describeClusterSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      clusters: "Clusters",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
