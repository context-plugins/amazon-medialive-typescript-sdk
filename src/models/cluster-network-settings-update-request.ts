import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  interfaceMappingUpdateRequestSchema,
  type InterfaceMappingUpdateRequest,
} from "./interface-mapping-update-request.js";

export type ClusterNetworkSettingsUpdateRequest = {
  /**
   * Include this parameter only if you want to change the default route for the Cluster. Specify
   * one network interface as the default route for traffic to and from the node. MediaLive Anywhere
   * uses this default when the destination for the traffic isn't covered by the route table for any
   * of the networks. Specify the value of the appropriate logicalInterfaceName parameter that you
   * create in the interfaceMappings.
   */
  defaultRoute?: string;
  /**
   * An array of interfaceMapping objects for this Cluster. Include this parameter only if you want
   * to change the interface mappings for the Cluster. Typically, you change the interface mappings
   * only to fix an error you made when creating the mapping. In an update request, make sure that
   * you enter the entire set of mappings again, not just the mappings that you want to add or
   * change. You define this mapping so that the mapping can be used by all the Nodes. Each mapping
   * logically connects one interface on the nodes with one Network. Each mapping consists of a pair
   * of parameters. The logicalInterface
   */
  interfaceMappings?: InterfaceMappingUpdateRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterNetworkSettingsUpdateRequestSchema: Schema<ClusterNetworkSettingsUpdateRequest> =
  s.object<ClusterNetworkSettingsUpdateRequest>(
    {
      defaultRoute: s.optional(s.string()),
      interfaceMappings: s.optional(s.array(s.lazy(() => interfaceMappingUpdateRequestSchema))),
      _keysMap: {
        defaultRoute: "DefaultRoute",
        interfaceMappings: "InterfaceMappings",
      },
    },
    { additionalProperties: s.json() },
  );
