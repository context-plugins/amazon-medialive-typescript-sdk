import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchFailedResultModelSchema, type BatchFailedResultModel } from "./batch-failed-result-model.js";
import {
  batchSuccessfulResultModelSchema,
  type BatchSuccessfulResultModel,
} from "./batch-successful-result-model.js";

export type BatchStartResponse = {
  /** List of failed operations */
  failed?: BatchFailedResultModel[];
  /** List of successful operations */
  successful?: BatchSuccessfulResultModel[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchStartResponseSchema: Schema<BatchStartResponse> = s.object<BatchStartResponse>(
  {
    failed: s.optional(s.array(s.lazy(() => batchFailedResultModelSchema))),
    successful: s.optional(s.array(s.lazy(() => batchSuccessfulResultModelSchema))),
    _keysMap: {
      failed: "Failed",
      successful: "Successful",
    },
  },
  { additionalProperties: s.json() },
);
