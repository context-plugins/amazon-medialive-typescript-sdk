import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InputWhitelistRuleCidr = {
  /** The IPv4 CIDR to whitelist. */
  cidr?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputWhitelistRuleCidrSchema: Schema<InputWhitelistRuleCidr> = s.object<InputWhitelistRuleCidr>(
  {
    cidr: s.optional(s.string()),
    _keysMap: {
      cidr: "Cidr",
    },
  },
  { additionalProperties: s.json() },
);
