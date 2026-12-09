import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eventBridgeRuleTemplateTargetSchema,
  type EventBridgeRuleTemplateTarget,
} from "./event-bridge-rule-template-target.js";
import { eventTypeSchema, type EventType } from "./event-type.js";

export type UpdateEventBridgeRuleTemplateResponse = {
  /** An eventbridge rule template's ARN (Amazon Resource Name) */
  arn?: string;
  createdAt?: Date;
  /** A resource's optional description. */
  description?: string;
  eventTargets?: EventBridgeRuleTemplateTarget[];
  eventType?: EventType;
  /**
   * An eventbridge rule template group's id. AWS provided template groups have ids that start with
   * `aws-`
   */
  groupId?: string;
  /** An eventbridge rule template's id. AWS provided templates have ids that start with `aws-` */
  id?: string;
  modifiedAt?: Date;
  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific
   * region.
   */
  name?: string;
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEventBridgeRuleTemplateResponseSchema: Schema<UpdateEventBridgeRuleTemplateResponse> =
  s.object<UpdateEventBridgeRuleTemplateResponse>(
    {
      arn: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      description: s.optional(s.string()),
      eventTargets: s.optional(s.array(s.lazy(() => eventBridgeRuleTemplateTargetSchema))),
      eventType: s.optional(s.lazy(() => eventTypeSchema)),
      groupId: s.optional(s.string()),
      id: s.optional(s.string()),
      modifiedAt: s.optional(s.dateTime()),
      name: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        arn: "Arn",
        createdAt: "CreatedAt",
        description: "Description",
        eventTargets: "EventTargets",
        eventType: "EventType",
        groupId: "GroupId",
        id: "Id",
        modifiedAt: "ModifiedAt",
        name: "Name",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
