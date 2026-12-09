import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InputDestinationVpc = {
  /** The availability zone of the Input destination. */
  availabilityZone?: string;
  /** The network interface ID of the Input destination in the VPC. */
  networkInterfaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputDestinationVpcSchema: Schema<InputDestinationVpc> = s.object<InputDestinationVpc>(
  {
    availabilityZone: s.optional(s.string()),
    networkInterfaceId: s.optional(s.string()),
    _keysMap: {
      availabilityZone: "AvailabilityZone",
      networkInterfaceId: "NetworkInterfaceId",
    },
  },
  { additionalProperties: s.json() },
);
