import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the input device has been configured (outside of MediaLive) to use a dynamic IP
 * address assignment (DHCP) or a static IP address.
 */
export const IpScheme = {
  Static: "STATIC",
  Dhcp: "DHCP",
} as const;
export type IpScheme = (typeof IpScheme)[keyof typeof IpScheme] | (string & {});

export const ipSchemeSchema: EnumSchema<IpScheme> = s.enumOf<IpScheme>(IpScheme);
