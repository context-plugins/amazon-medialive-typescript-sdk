import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduleActionSchema, type ScheduleAction } from "./schedule-action.js";

export type BatchScheduleActionCreateResult = {
  /** List of actions that have been created in the schedule. */
  scheduleActions: ScheduleAction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchScheduleActionCreateResultSchema: Schema<BatchScheduleActionCreateResult> =
  s.object<BatchScheduleActionCreateResult>(
    {
      scheduleActions: s.array(s.lazy(() => scheduleActionSchema)),
      _keysMap: {
        scheduleActions: "ScheduleActions",
      },
    },
    { additionalProperties: s.json() },
  );
