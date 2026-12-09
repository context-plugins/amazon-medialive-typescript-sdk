import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eventBridgeRuleTemplateTargetSchema,
  type EventBridgeRuleTemplateTarget,
} from "./event-bridge-rule-template-target.js";
import { eventTypeSchema, type EventType } from "./event-type.js";

export type ProdEventbridgeRuleTemplatesRequest = {
  /** A resource's optional description. */
  description?: string;
  eventTargets?: EventBridgeRuleTemplateTarget[];
  eventType: EventType;
  /** An eventbridge rule template group's identifier. Can be either be its id or current name. */
  groupIdentifier: string;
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

export const prodEventbridgeRuleTemplatesRequestSchema: Schema<ProdEventbridgeRuleTemplatesRequest> =
  s.object<ProdEventbridgeRuleTemplatesRequest>(
    {
      description: s.optional(s.string()),
      eventTargets: s.optional(s.array(s.lazy(() => eventBridgeRuleTemplateTargetSchema))),
      eventType: eventTypeSchema,
      groupIdentifier: s.string(),
      name: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
      requestId: s.optional(s.string()),
      _keysMap: {
        description: "Description",
        eventTargets: "EventTargets",
        eventType: "EventType",
        groupIdentifier: "GroupIdentifier",
        name: "Name",
        tags: "Tags",
        requestId: "RequestId",
      },
    },
    { additionalProperties: s.json() },
  );
