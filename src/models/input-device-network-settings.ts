import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipSchemeSchema, type IpScheme } from "./ip-scheme.js";

export type InputDeviceNetworkSettings = {
  /** The DNS addresses of the input device. */
  dnsAddresses?: string[];
  /** The network gateway IP address. */
  gateway?: string;
  /** The IP address of the input device. */
  ipAddress?: string;
  /**
   * Specifies whether the input device has been configured (outside of MediaLive) to use a dynamic
   * IP address assignment (DHCP) or a static IP address.
   */
  ipScheme?: IpScheme;
  /** The subnet mask of the input device. */
  subnetMask?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputDeviceNetworkSettingsSchema: Schema<InputDeviceNetworkSettings> =
  s.object<InputDeviceNetworkSettings>(
    {
      dnsAddresses: s.optional(s.array(s.string())),
      gateway: s.optional(s.string()),
      ipAddress: s.optional(s.string()),
      ipScheme: s.optional(s.lazy(() => ipSchemeSchema)),
      subnetMask: s.optional(s.string()),
      _keysMap: {
        dnsAddresses: "DnsAddresses",
        gateway: "Gateway",
        ipAddress: "IpAddress",
        ipScheme: "IpScheme",
        subnetMask: "SubnetMask",
      },
    },
    { additionalProperties: s.json() },
  );
