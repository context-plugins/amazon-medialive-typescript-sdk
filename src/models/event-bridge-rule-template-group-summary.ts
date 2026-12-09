import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventBridgeRuleTemplateGroupSummary = {
  /** An eventbridge rule template group's ARN (Amazon Resource Name) */
  arn: string;
  createdAt: Date;
  /** A resource's optional description. */
  description?: string;
  /**
   * An eventbridge rule template group's id. AWS provided template groups have ids that start with
   * `aws-`
   */
  id: string;
  modifiedAt?: Date;
  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific
   * region.
   */
  name: string;
  tags?: Record<string, string>;
  /** The number of templates in a group. */
  templateCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventBridgeRuleTemplateGroupSummarySchema: Schema<EventBridgeRuleTemplateGroupSummary> =
  s.object<EventBridgeRuleTemplateGroupSummary>(
    {
      arn: s.string(),
      createdAt: s.dateTime(),
      description: s.optional(s.string()),
      id: s.string(),
      modifiedAt: s.optional(s.dateTime()),
      name: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
      templateCount: s.int(),
      _keysMap: {
        arn: "Arn",
        createdAt: "CreatedAt",
        description: "Description",
        id: "Id",
        modifiedAt: "ModifiedAt",
        name: "Name",
        tags: "Tags",
        templateCount: "TemplateCount",
      },
    },
    { additionalProperties: s.json() },
  );
