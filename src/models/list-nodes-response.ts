import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { describeNodeSummarySchema, type DescribeNodeSummary } from "./describe-node-summary.js";

export type ListNodesResponse = {
  /** Token for the next result. */
  nextToken?: string;
  /** An array of Nodes that exist in the Cluster. */
  nodes?: DescribeNodeSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNodesResponseSchema: Schema<ListNodesResponse> = s.object<ListNodesResponse>(
  {
    nextToken: s.optional(s.string()),
    nodes: s.optional(s.array(s.lazy(() => describeNodeSummarySchema))),
    _keysMap: {
      nextToken: "NextToken",
      nodes: "Nodes",
    },
  },
  { additionalProperties: s.json() },
);
