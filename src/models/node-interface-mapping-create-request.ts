import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkInterfaceModeNodeInterfaceMappingCreateRequestSchema,
  type NetworkInterfaceModeNodeInterfaceMappingCreateRequest,
} from "./network-interface-mode-node-interface-mapping-create-request.js";

export type NodeInterfaceMappingCreateRequest = {
  /**
   * Specify one of the logicalInterfaceNames that you created in the Cluster that this node belongs
   * to. For example, my-Inputs-Interface.
   */
  logicalInterfaceName?: string;
  /** The style of the network -- NAT or BRIDGE. */
  networkInterfaceMode?: NetworkInterfaceModeNodeInterfaceMappingCreateRequest;
  /**
   * Specify the physical name that corresponds to the logicalInterfaceName that you specified in
   * this interface mapping. For example, Eth1 or ENO1234EXAMPLE.
   */
  physicalInterfaceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nodeInterfaceMappingCreateRequestSchema: Schema<NodeInterfaceMappingCreateRequest> =
  s.object<NodeInterfaceMappingCreateRequest>(
    {
      logicalInterfaceName: s.optional(s.string()),
      networkInterfaceMode: s.optional(
        s.lazy(() => networkInterfaceModeNodeInterfaceMappingCreateRequestSchema),
      ),
      physicalInterfaceName: s.optional(s.string()),
      _keysMap: {
        logicalInterfaceName: "LogicalInterfaceName",
        networkInterfaceMode: "NetworkInterfaceMode",
        physicalInterfaceName: "PhysicalInterfaceName",
      },
    },
    { additionalProperties: s.json() },
  );
