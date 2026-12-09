import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchAlarmTemplateGroupSummarySchema,
  type CloudWatchAlarmTemplateGroupSummary,
} from "./cloud-watch-alarm-template-group-summary.js";

export type ListCloudWatchAlarmTemplateGroupsResponse = {
  cloudWatchAlarmTemplateGroups?: CloudWatchAlarmTemplateGroupSummary[];
  /** A token used to retrieve the next set of results in paginated list responses. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCloudWatchAlarmTemplateGroupsResponseSchema: Schema<ListCloudWatchAlarmTemplateGroupsResponse> =
  s.object<ListCloudWatchAlarmTemplateGroupsResponse>(
    {
      cloudWatchAlarmTemplateGroups: s.optional(
        s.array(s.lazy(() => cloudWatchAlarmTemplateGroupSummarySchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        cloudWatchAlarmTemplateGroups: "CloudWatchAlarmTemplateGroups",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
