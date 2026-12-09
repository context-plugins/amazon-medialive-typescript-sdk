import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eventBridgeRuleTemplateGroupSummarySchema,
  type EventBridgeRuleTemplateGroupSummary,
} from "./event-bridge-rule-template-group-summary.js";

export type ListEventBridgeRuleTemplateGroupsResponse = {
  eventBridgeRuleTemplateGroups?: EventBridgeRuleTemplateGroupSummary[];
  /** A token used to retrieve the next set of results in paginated list responses. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEventBridgeRuleTemplateGroupsResponseSchema: Schema<ListEventBridgeRuleTemplateGroupsResponse> =
  s.object<ListEventBridgeRuleTemplateGroupsResponse>(
    {
      eventBridgeRuleTemplateGroups: s.optional(
        s.array(s.lazy(() => eventBridgeRuleTemplateGroupSummarySchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        eventBridgeRuleTemplateGroups: "EventBridgeRuleTemplateGroups",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
