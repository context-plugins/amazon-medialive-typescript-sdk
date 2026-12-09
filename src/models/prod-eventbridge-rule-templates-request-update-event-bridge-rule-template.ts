import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eventBridgeRuleTemplateTargetSchema,
  type EventBridgeRuleTemplateTarget,
} from "./event-bridge-rule-template-target.js";
import { eventTypeSchema, type EventType } from "./event-type.js";

export type ProdEventbridgeRuleTemplatesRequestUpdateEventBridgeRuleTemplate = {
  /** A resource's optional description. */
  description?: string;
  eventTargets?: EventBridgeRuleTemplateTarget[];
  eventType?: EventType;
  /** An eventbridge rule template group's identifier. Can be either be its id or current name. */
  groupIdentifier?: string;
  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific
   * region.
   */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodEventbridgeRuleTemplatesRequestUpdateEventBridgeRuleTemplateSchema: Schema<ProdEventbridgeRuleTemplatesRequestUpdateEventBridgeRuleTemplate> =
  s.object<ProdEventbridgeRuleTemplatesRequestUpdateEventBridgeRuleTemplate>(
    {
      description: s.optional(s.string()),
      eventTargets: s.optional(s.array(s.lazy(() => eventBridgeRuleTemplateTargetSchema))),
      eventType: s.optional(s.lazy(() => eventTypeSchema)),
      groupIdentifier: s.optional(s.string()),
      name: s.optional(s.string()),
      _keysMap: {
        description: "Description",
        eventTargets: "EventTargets",
        eventType: "EventType",
        groupIdentifier: "GroupIdentifier",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
