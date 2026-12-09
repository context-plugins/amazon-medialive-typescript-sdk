import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpPoolUpdateRequest = {
  /** A CIDR block of IP addresses to reserve for MediaLive Anywhere. */
  cidr?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipPoolUpdateRequestSchema: Schema<IpPoolUpdateRequest> = s.object<IpPoolUpdateRequest>(
  {
    cidr: s.optional(s.string()),
    _keysMap: {
      cidr: "Cidr",
    },
  },
  { additionalProperties: s.json() },
);
