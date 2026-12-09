import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchScheduleActionCreateResultSchema,
  type BatchScheduleActionCreateResult,
} from "./batch-schedule-action-create-result.js";
import {
  batchScheduleActionDeleteResultSchema,
  type BatchScheduleActionDeleteResult,
} from "./batch-schedule-action-delete-result.js";

export type BatchUpdateScheduleResponse = {
  creates?: BatchScheduleActionCreateResult;
  deletes?: BatchScheduleActionDeleteResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateScheduleResponseSchema: Schema<BatchUpdateScheduleResponse> =
  s.object<BatchUpdateScheduleResponse>(
    {
      creates: s.optional(s.lazy(() => batchScheduleActionCreateResultSchema)),
      deletes: s.optional(s.lazy(() => batchScheduleActionDeleteResultSchema)),
      _keysMap: {
        creates: "Creates",
        deletes: "Deletes",
      },
    },
    { additionalProperties: s.json() },
  );
