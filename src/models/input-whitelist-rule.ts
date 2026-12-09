import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InputWhitelistRule = {
  /** The IPv4 CIDR that's whitelisted. */
  cidr?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputWhitelistRuleSchema: Schema<InputWhitelistRule> = s.object<InputWhitelistRule>(
  {
    cidr: s.optional(s.string()),
    _keysMap: {
      cidr: "Cidr",
    },
  },
  { additionalProperties: s.json() },
);
