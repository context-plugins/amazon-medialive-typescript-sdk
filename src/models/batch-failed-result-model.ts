import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchFailedResultModel = {
  /** ARN of the resource */
  arn?: string;
  /** Error code for the failed operation */
  code?: string;
  /** ID of the resource */
  id?: string;
  /** Error message for the failed operation */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchFailedResultModelSchema: Schema<BatchFailedResultModel> = s.object<BatchFailedResultModel>(
  {
    arn: s.optional(s.string()),
    code: s.optional(s.string()),
    id: s.optional(s.string()),
    message: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
      code: "Code",
      id: "Id",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
