import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterNetworkSettingsSchema, type ClusterNetworkSettings } from "./cluster-network-settings.js";
import { clusterTypeSchema, type ClusterType } from "./cluster-type.js";
import { stateCreatingActiveSchema, type StateCreatingActive } from "./state-creating-active.js";

export type UpdateClusterResponse = {
  /** The ARN of the Cluster. */
  arn?: string;
  /**
   * An array of the IDs of the Channels that are associated with this Cluster. One Channel is
   * associated with the Cluster as follows: A Channel belongs to a ChannelPlacementGroup. A
   * ChannelPlacementGroup is attached to a Node. A Node belongs to a Cluster.
   */
  channelIds?: string[];
  /** The hardware type for the Cluster */
  clusterType?: ClusterType;
  /** The unique ID of the Cluster. */
  id?: string;
  /** The user-specified name of the Cluster. */
  name?: string;
  networkSettings?: ClusterNetworkSettings;
  /** The current state of the Cluster. */
  state?: StateCreatingActive;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateClusterResponseSchema: Schema<UpdateClusterResponse> = s.object<UpdateClusterResponse>(
  {
    arn: s.optional(s.string()),
    channelIds: s.optional(s.array(s.string())),
    clusterType: s.optional(s.lazy(() => clusterTypeSchema)),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    networkSettings: s.optional(s.lazy(() => clusterNetworkSettingsSchema)),
    state: s.optional(s.lazy(() => stateCreatingActiveSchema)),
    _keysMap: {
      arn: "Arn",
      channelIds: "ChannelIds",
      clusterType: "ClusterType",
      id: "Id",
      name: "Name",
      networkSettings: "NetworkSettings",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
