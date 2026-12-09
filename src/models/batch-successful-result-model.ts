import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchSuccessfulResultModel = {
  /** ARN of the resource */
  arn?: string;
  /** ID of the resource */
  id?: string;
  /** Current state of the resource */
  state?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchSuccessfulResultModelSchema: Schema<BatchSuccessfulResultModel> =
  s.object<BatchSuccessfulResultModel>(
    {
      arn: s.optional(s.string()),
      id: s.optional(s.string()),
      state: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        id: "Id",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
