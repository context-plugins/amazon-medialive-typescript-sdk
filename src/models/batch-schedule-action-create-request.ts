import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduleActionSchema, type ScheduleAction } from "./schedule-action.js";

export type BatchScheduleActionCreateRequest = {
  /** A list of schedule actions to create. */
  scheduleActions: ScheduleAction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchScheduleActionCreateRequestSchema: Schema<BatchScheduleActionCreateRequest> =
  s.object<BatchScheduleActionCreateRequest>(
    {
      scheduleActions: s.array(s.lazy(() => scheduleActionSchema)),
      _keysMap: {
        scheduleActions: "ScheduleActions",
      },
    },
    { additionalProperties: s.json() },
  );
