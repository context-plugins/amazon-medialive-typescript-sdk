import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputWhitelistRuleCidrSchema, type InputWhitelistRuleCidr } from "./input-whitelist-rule-cidr.js";

export type ProdInputSecurityGroupsRequest = {
  /** A collection of key-value pairs. */
  tags?: Record<string, string>;
  /** List of IPv4 CIDR addresses to whitelist */
  whitelistRules?: InputWhitelistRuleCidr[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodInputSecurityGroupsRequestSchema: Schema<ProdInputSecurityGroupsRequest> =
  s.object<ProdInputSecurityGroupsRequest>(
    {
      tags: s.optional(s.record(s.string(), s.string())),
      whitelistRules: s.optional(s.array(s.lazy(() => inputWhitelistRuleCidrSchema))),
      _keysMap: {
        tags: "Tags",
        whitelistRules: "WhitelistRules",
      },
    },
    { additionalProperties: s.json() },
  );
