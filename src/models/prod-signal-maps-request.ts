import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProdSignalMapsRequest = {
  cloudWatchAlarmTemplateGroupIdentifiers?: string[];
  /** A resource's optional description. */
  description?: string;
  /** A top-level supported AWS resource ARN to discovery a signal map from. */
  discoveryEntryPointArn: string;
  eventBridgeRuleTemplateGroupIdentifiers?: string[];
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

export const prodSignalMapsRequestSchema: Schema<ProdSignalMapsRequest> = s.object<ProdSignalMapsRequest>(
  {
    cloudWatchAlarmTemplateGroupIdentifiers: s.optional(s.array(s.string())),
    description: s.optional(s.string()),
    discoveryEntryPointArn: s.string(),
    eventBridgeRuleTemplateGroupIdentifiers: s.optional(s.array(s.string())),
    name: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    requestId: s.optional(s.string()),
    _keysMap: {
      cloudWatchAlarmTemplateGroupIdentifiers: "CloudWatchAlarmTemplateGroupIdentifiers",
      description: "Description",
      discoveryEntryPointArn: "DiscoveryEntryPointArn",
      eventBridgeRuleTemplateGroupIdentifiers: "EventBridgeRuleTemplateGroupIdentifiers",
      name: "Name",
      tags: "Tags",
      requestId: "RequestId",
    },
  },
  { additionalProperties: s.json() },
);
