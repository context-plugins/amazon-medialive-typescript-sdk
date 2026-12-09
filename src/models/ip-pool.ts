import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpPool = {
  /** A CIDR block of IP addresses that are reserved for MediaLive Anywhere. */
  cidr?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipPoolSchema: Schema<IpPool> = s.object<IpPool>(
  {
    cidr: s.optional(s.string()),
    _keysMap: {
      cidr: "Cidr",
    },
  },
  { additionalProperties: s.json() },
);
