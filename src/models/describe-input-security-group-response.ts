import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputWhitelistRuleSchema, type InputWhitelistRule } from "./input-whitelist-rule.js";
import { stateIdleSchema, type StateIdle } from "./state-idle.js";

export type DescribeInputSecurityGroupResponse = {
  /** Unique ARN of Input Security Group */
  arn?: string;
  /** The Id of the Input Security Group */
  id?: string;
  /** The list of inputs currently using this Input Security Group. */
  inputs?: string[];
  /** The current state of the Input Security Group. */
  state?: StateIdle;
  /** A collection of key-value pairs. */
  tags?: Record<string, string>;
  /** Whitelist rules and their sync status */
  whitelistRules?: InputWhitelistRule[];
  /**
   * The list of channels currently using this Input Security Group as their channel security group.
   */
  channels?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInputSecurityGroupResponseSchema: Schema<DescribeInputSecurityGroupResponse> =
  s.object<DescribeInputSecurityGroupResponse>(
    {
      arn: s.optional(s.string()),
      id: s.optional(s.string()),
      inputs: s.optional(s.array(s.string())),
      state: s.optional(s.lazy(() => stateIdleSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      whitelistRules: s.optional(s.array(s.lazy(() => inputWhitelistRuleSchema))),
      channels: s.optional(s.array(s.string())),
      _keysMap: {
        arn: "Arn",
        id: "Id",
        inputs: "Inputs",
        state: "State",
        tags: "Tags",
        whitelistRules: "WhitelistRules",
        channels: "Channels",
      },
    },
    { additionalProperties: s.json() },
  );
