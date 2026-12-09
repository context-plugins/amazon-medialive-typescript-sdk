import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProdEventbridgeRuleTemplateGroupsRequest = {
  /** A resource's optional description. */
  description?: string;
  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific
   * region.
   */
  name: string;
  tags?: Record<string, string>;
  /**
   * An ID that you assign to a create request. This ID ensures idempotency when creating resources.
   */
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodEventbridgeRuleTemplateGroupsRequestSchema: Schema<ProdEventbridgeRuleTemplateGroupsRequest> =
  s.object<ProdEventbridgeRuleTemplateGroupsRequest>(
    {
      description: s.optional(s.string()),
      name: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
      requestId: s.optional(s.string()),
      _keysMap: {
        description: "Description",
        name: "Name",
        tags: "Tags",
        requestId: "RequestId",
      },
    },
    { additionalProperties: s.json() },
  );
