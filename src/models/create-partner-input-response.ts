import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputSchema, type Input } from "./input.js";

export type CreatePartnerInputResponse = {
  input?: Input;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPartnerInputResponseSchema: Schema<CreatePartnerInputResponse> =
  s.object<CreatePartnerInputResponse>(
    {
      input: s.optional(s.lazy(() => inputSchema)),
      _keysMap: {
        input: "Input",
      },
    },
    { additionalProperties: s.json() },
  );
