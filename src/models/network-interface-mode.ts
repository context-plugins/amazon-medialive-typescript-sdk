import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const NetworkInterfaceMode = {
  Nat: "NAT",
  Bridge: "BRIDGE",
} as const;
export type NetworkInterfaceMode =
  | (typeof NetworkInterfaceMode)[keyof typeof NetworkInterfaceMode]
  | (string & {});

export const networkInterfaceModeSchema: EnumSchema<NetworkInterfaceMode> =
  s.enumOf<NetworkInterfaceMode>(NetworkInterfaceMode);
