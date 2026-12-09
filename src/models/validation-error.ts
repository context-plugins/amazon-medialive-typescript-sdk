import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidationError = {
  /** Path to the source of the error. */
  elementPath?: string;
  /** The error message. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationErrorSchema: Schema<ValidationError> = s.object<ValidationError>(
  {
    elementPath: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
    _keysMap: {
      elementPath: "ElementPath",
      errorMessage: "ErrorMessage",
    },
  },
  { additionalProperties: s.json() },
);
