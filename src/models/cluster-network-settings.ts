import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { interfaceMappingSchema, type InterfaceMapping } from "./interface-mapping.js";

export type ClusterNetworkSettings = {
  /**
   * The network interface that is the default route for traffic to and from the node. MediaLive
   * Anywhere uses this default when the destination for the traffic isn't covered by the route
   * table for any of the networks. Specify the value of the appropriate logicalInterfaceName
   * parameter that you create in the interfaceMappings.
   */
  defaultRoute?: string;
  /**
   * An array of interfaceMapping objects for this Cluster. Each mapping logically connects one
   * interface on the nodes with one Network. You need only one mapping for each interface because
   * all the Nodes share the mapping.
   */
  interfaceMappings?: InterfaceMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterNetworkSettingsSchema: Schema<ClusterNetworkSettings> = s.object<ClusterNetworkSettings>(
  {
    defaultRoute: s.optional(s.string()),
    interfaceMappings: s.optional(s.array(s.lazy(() => interfaceMappingSchema))),
    _keysMap: {
      defaultRoute: "DefaultRoute",
      interfaceMappings: "InterfaceMappings",
    },
  },
  { additionalProperties: s.json() },
);
