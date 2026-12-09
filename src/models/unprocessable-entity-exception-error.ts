import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { validationErrorSchema, type ValidationError } from "./validation-error.js";

export type UnprocessableEntityExceptionError = {
  /** The error message. */
  message?: string;
  /** A collection of validation error responses. */
  validationErrors?: ValidationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unprocessableEntityExceptionErrorSchema: Schema<UnprocessableEntityExceptionError> =
  s.object<UnprocessableEntityExceptionError>(
    {
      message: s.optional(s.string()),
      validationErrors: s.optional(s.array(s.lazy(() => validationErrorSchema))),
      _keysMap: {
        message: "Message",
        validationErrors: "ValidationErrors",
      },
    },
    { additionalProperties: s.json() },
  );
