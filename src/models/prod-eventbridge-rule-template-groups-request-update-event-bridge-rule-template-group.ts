import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProdEventbridgeRuleTemplateGroupsRequestUpdateEventBridgeRuleTemplateGroup = {
  /** A resource's optional description. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodEventbridgeRuleTemplateGroupsRequestUpdateEventBridgeRuleTemplateGroupSchema: Schema<ProdEventbridgeRuleTemplateGroupsRequestUpdateEventBridgeRuleTemplateGroup> =
  s.object<ProdEventbridgeRuleTemplateGroupsRequestUpdateEventBridgeRuleTemplateGroup>(
    {
      description: s.optional(s.string()),
      _keysMap: {
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
