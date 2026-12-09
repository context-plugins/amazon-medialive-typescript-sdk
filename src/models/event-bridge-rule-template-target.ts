import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventBridgeRuleTemplateTarget = {
  /** Target ARNs must be either an SNS topic or CloudWatch log group. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventBridgeRuleTemplateTargetSchema: Schema<EventBridgeRuleTemplateTarget> =
  s.object<EventBridgeRuleTemplateTarget>(
    {
      arn: s.string(),
      _keysMap: {
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
