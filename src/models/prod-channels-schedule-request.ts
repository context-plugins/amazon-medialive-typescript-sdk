import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchScheduleActionCreateRequestSchema,
  type BatchScheduleActionCreateRequest,
} from "./batch-schedule-action-create-request.js";
import {
  batchScheduleActionDeleteRequestSchema,
  type BatchScheduleActionDeleteRequest,
} from "./batch-schedule-action-delete-request.js";

export type ProdChannelsScheduleRequest = {
  creates?: BatchScheduleActionCreateRequest;
  deletes?: BatchScheduleActionDeleteRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodChannelsScheduleRequestSchema: Schema<ProdChannelsScheduleRequest> =
  s.object<ProdChannelsScheduleRequest>(
    {
      creates: s.optional(s.lazy(() => batchScheduleActionCreateRequestSchema)),
      deletes: s.optional(s.lazy(() => batchScheduleActionDeleteRequestSchema)),
      _keysMap: {
        creates: "Creates",
        deletes: "Deletes",
      },
    },
    { additionalProperties: s.json() },
  );
