import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduleActionSchema, type ScheduleAction } from "./schedule-action.js";

export type DescribeScheduleResponse = {
  /** The next token; for use in pagination. */
  nextToken?: string;
  /** The list of actions in the schedule. */
  scheduleActions?: ScheduleAction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeScheduleResponseSchema: Schema<DescribeScheduleResponse> =
  s.object<DescribeScheduleResponse>(
    {
      nextToken: s.optional(s.string()),
      scheduleActions: s.optional(s.array(s.lazy(() => scheduleActionSchema))),
      _keysMap: {
        nextToken: "NextToken",
        scheduleActions: "ScheduleActions",
      },
    },
    { additionalProperties: s.json() },
  );
