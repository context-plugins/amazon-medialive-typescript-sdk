import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  interfaceMappingCreateRequestSchema,
  type InterfaceMappingCreateRequest,
} from "./interface-mapping-create-request.js";

export type ClusterNetworkSettingsCreateRequest = {
  /**
   * Specify one network interface as the default route for traffic to and from the Node. MediaLive
   * Anywhere uses this default when the destination for the traffic isn't covered by the route
   * table for any of the networks. Specify the value of the appropriate logicalInterfaceName
   * parameter that you create in the interfaceMappings.
   */
  defaultRoute?: string;
  /**
   * An array of interfaceMapping objects for this Cluster. You must create a mapping for node
   * interfaces that you plan to use for encoding traffic. You typically don't create a mapping for
   * the management interface. You define this mapping in the Cluster so that the mapping can be
   * used by all the Nodes. Each mapping logically connects one interface on the nodes with one
   * Network. Each mapping consists of a pair of parameters. The logicalInterfaceName parameter
   * creates a logical name for the Node interface that handles a specific type of traffic. For
   * example, my-Inputs-Interface. The networkID parame
   */
  interfaceMappings?: InterfaceMappingCreateRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterNetworkSettingsCreateRequestSchema: Schema<ClusterNetworkSettingsCreateRequest> =
  s.object<ClusterNetworkSettingsCreateRequest>(
    {
      defaultRoute: s.optional(s.string()),
      interfaceMappings: s.optional(s.array(s.lazy(() => interfaceMappingCreateRequestSchema))),
      _keysMap: {
        defaultRoute: "DefaultRoute",
        interfaceMappings: "InterfaceMappings",
      },
    },
    { additionalProperties: s.json() },
  );
