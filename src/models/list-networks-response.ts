import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { describeNetworkSummarySchema, type DescribeNetworkSummary } from "./describe-network-summary.js";

export type ListNetworksResponse = {
  /** An array of networks that you have created. */
  networks?: DescribeNetworkSummary[];
  /** Token for the next ListNetworks request. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNetworksResponseSchema: Schema<ListNetworksResponse> = s.object<ListNetworksResponse>(
  {
    networks: s.optional(s.array(s.lazy(() => describeNetworkSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      networks: "Networks",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
