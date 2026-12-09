import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clusterNetworkSettingsUpdateRequestSchema,
  type ClusterNetworkSettingsUpdateRequest,
} from "./cluster-network-settings-update-request.js";

export type ProdClustersRequestUpdateCluster = {
  /**
   * Include this parameter only if you want to change the current name of the Cluster. Specify a
   * name that is unique in the AWS account. You can't change the name. Names are case-sensitive.
   */
  name?: string;
  networkSettings?: ClusterNetworkSettingsUpdateRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodClustersRequestUpdateClusterSchema: Schema<ProdClustersRequestUpdateCluster> =
  s.object<ProdClustersRequestUpdateCluster>(
    {
      name: s.optional(s.string()),
      networkSettings: s.optional(s.lazy(() => clusterNetworkSettingsUpdateRequestSchema)),
      _keysMap: {
        name: "Name",
        networkSettings: "NetworkSettings",
      },
    },
    { additionalProperties: s.json() },
  );
