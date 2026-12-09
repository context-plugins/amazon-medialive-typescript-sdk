import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inputAwsElementalMediaLiveProdApiSchema,
  type InputAwsElementalMediaLiveProdApi,
} from "./input-aws-elemental-media-live-prod-api.js";

export type CreateInputResponse = {
  input?: InputAwsElementalMediaLiveProdApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createInputResponseSchema: Schema<CreateInputResponse> = s.object<CreateInputResponse>(
  {
    input: s.optional(s.lazy(() => inputAwsElementalMediaLiveProdApiSchema)),
    _keysMap: {
      input: "Input",
    },
  },
  { additionalProperties: s.json() },
);
