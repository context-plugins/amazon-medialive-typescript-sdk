import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProdSignalMapsRequestStartUpdateSignalMap = {
  cloudWatchAlarmTemplateGroupIdentifiers?: string[];
  /** A resource's optional description. */
  description?: string;
  /** A top-level supported AWS resource ARN to discovery a signal map from. */
  discoveryEntryPointArn?: string;
  eventBridgeRuleTemplateGroupIdentifiers?: string[];
  /**
   * If true, will force a rediscovery of a signal map if an unchanged discoveryEntryPointArn is
   * provided.
   */
  forceRediscovery?: boolean;
  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific
   * region.
   */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodSignalMapsRequestStartUpdateSignalMapSchema: Schema<ProdSignalMapsRequestStartUpdateSignalMap> =
  s.object<ProdSignalMapsRequestStartUpdateSignalMap>(
    {
      cloudWatchAlarmTemplateGroupIdentifiers: s.optional(s.array(s.string())),
      description: s.optional(s.string()),
      discoveryEntryPointArn: s.optional(s.string()),
      eventBridgeRuleTemplateGroupIdentifiers: s.optional(s.array(s.string())),
      forceRediscovery: s.optional(s.boolean()),
      name: s.optional(s.string()),
      _keysMap: {
        cloudWatchAlarmTemplateGroupIdentifiers: "CloudWatchAlarmTemplateGroupIdentifiers",
        description: "Description",
        discoveryEntryPointArn: "DiscoveryEntryPointArn",
        eventBridgeRuleTemplateGroupIdentifiers: "EventBridgeRuleTemplateGroupIdentifiers",
        forceRediscovery: "ForceRediscovery",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
