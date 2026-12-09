import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProdClustersChannelplacementgroupsRequestUpdateChannelPlacementGroup = {
  /**
   * Include this parameter only if you want to change the current name of the
   * ChannelPlacementGroup. Specify a name that is unique in the Cluster. You can't change the name.
   * Names are case-sensitive.
   */
  name?: string;
  /**
   * Include this parameter only if you want to change the list of Nodes that are associated with
   * the ChannelPlacementGroup.
   */
  nodes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodClustersChannelplacementgroupsRequestUpdateChannelPlacementGroupSchema: Schema<ProdClustersChannelplacementgroupsRequestUpdateChannelPlacementGroup> =
  s.object<ProdClustersChannelplacementgroupsRequestUpdateChannelPlacementGroup>(
    {
      name: s.optional(s.string()),
      nodes: s.optional(s.array(s.string())),
      _keysMap: {
        name: "Name",
        nodes: "Nodes",
      },
    },
    { additionalProperties: s.json() },
  );
