import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchAlarmTemplateSummarySchema,
  type CloudWatchAlarmTemplateSummary,
} from "./cloud-watch-alarm-template-summary.js";

export type ListCloudWatchAlarmTemplatesResponse = {
  cloudWatchAlarmTemplates?: CloudWatchAlarmTemplateSummary[];
  /** A token used to retrieve the next set of results in paginated list responses. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCloudWatchAlarmTemplatesResponseSchema: Schema<ListCloudWatchAlarmTemplatesResponse> =
  s.object<ListCloudWatchAlarmTemplatesResponse>(
    {
      cloudWatchAlarmTemplates: s.optional(s.array(s.lazy(() => cloudWatchAlarmTemplateSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        cloudWatchAlarmTemplates: "CloudWatchAlarmTemplates",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
