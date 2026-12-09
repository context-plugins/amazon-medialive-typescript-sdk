import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProdClustersChannelplacementgroupsRequest = {
  /**
   * Specify a name that is unique in the Cluster. You can't change the name. Names are
   * case-sensitive.
   */
  name?: string;
  /**
   * An array of one ID for the Node that you want to associate with the ChannelPlacementGroup. (You
   * can't associate more than one Node with the ChannelPlacementGroup.) The Node and the
   * ChannelPlacementGroup must be in the same Cluster.
   */
  nodes?: string[];
  /**
   * An ID that you assign to a create request. This ID ensures idempotency when creating resources.
   * the request.
   */
  requestId?: string;
  /** A collection of key-value pairs. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodClustersChannelplacementgroupsRequestSchema: Schema<ProdClustersChannelplacementgroupsRequest> =
  s.object<ProdClustersChannelplacementgroupsRequest>(
    {
      name: s.optional(s.string()),
      nodes: s.optional(s.array(s.string())),
      requestId: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        name: "Name",
        nodes: "Nodes",
        requestId: "RequestId",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
