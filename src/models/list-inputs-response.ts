import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inputAwsElementalMediaLiveProdApiSchema,
  type InputAwsElementalMediaLiveProdApi,
} from "./input-aws-elemental-media-live-prod-api.js";

export type ListInputsResponse = {
  inputs?: InputAwsElementalMediaLiveProdApi[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInputsResponseSchema: Schema<ListInputsResponse> = s.object<ListInputsResponse>(
  {
    inputs: s.optional(s.array(s.lazy(() => inputAwsElementalMediaLiveProdApiSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      inputs: "Inputs",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
