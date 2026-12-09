import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkInterfaceModeSchema, type NetworkInterfaceMode } from "./network-interface-mode.js";

export type NodeInterfaceMapping = {
  /** A uniform logical interface name to address in a MediaLive channel configuration. */
  logicalInterfaceName?: string;
  networkInterfaceMode?: NetworkInterfaceMode;
  /** The name of the physical interface on the hardware that will be running Elemental anywhere. */
  physicalInterfaceName?: string;
  /** The IP addresses associated with the physical interface on the node hardware. */
  physicalInterfaceIpAddresses?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nodeInterfaceMappingSchema: Schema<NodeInterfaceMapping> = s.object<NodeInterfaceMapping>(
  {
    logicalInterfaceName: s.optional(s.string()),
    networkInterfaceMode: s.optional(s.lazy(() => networkInterfaceModeSchema)),
    physicalInterfaceName: s.optional(s.string()),
    physicalInterfaceIpAddresses: s.optional(s.array(s.string())),
    _keysMap: {
      logicalInterfaceName: "LogicalInterfaceName",
      networkInterfaceMode: "NetworkInterfaceMode",
      physicalInterfaceName: "PhysicalInterfaceName",
      physicalInterfaceIpAddresses: "PhysicalInterfaceIpAddresses",
    },
  },
  { additionalProperties: s.json() },
);
