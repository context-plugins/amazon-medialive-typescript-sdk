import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The style of the network -- NAT or BRIDGE. */
export const NetworkInterfaceModeNodeInterfaceMappingCreateRequest = {
  Nat: "NAT",
  Bridge: "BRIDGE",
} as const;
export type NetworkInterfaceModeNodeInterfaceMappingCreateRequest =
  | (typeof NetworkInterfaceModeNodeInterfaceMappingCreateRequest)[keyof typeof NetworkInterfaceModeNodeInterfaceMappingCreateRequest]
  | (string & {});

export const networkInterfaceModeNodeInterfaceMappingCreateRequestSchema: EnumSchema<NetworkInterfaceModeNodeInterfaceMappingCreateRequest> =
  s.enumOf<NetworkInterfaceModeNodeInterfaceMappingCreateRequest>(
    NetworkInterfaceModeNodeInterfaceMappingCreateRequest,
  );
