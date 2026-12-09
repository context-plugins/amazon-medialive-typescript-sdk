import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduleActionSchema, type ScheduleAction } from "./schedule-action.js";

export type BatchScheduleActionDeleteResult = {
  /** List of actions that have been deleted from the schedule. */
  scheduleActions: ScheduleAction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchScheduleActionDeleteResultSchema: Schema<BatchScheduleActionDeleteResult> =
  s.object<BatchScheduleActionDeleteResult>(
    {
      scheduleActions: s.array(s.lazy(() => scheduleActionSchema)),
      _keysMap: {
        scheduleActions: "ScheduleActions",
      },
    },
    { additionalProperties: s.json() },
  );
