import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputSecurityGroupSchema, type InputSecurityGroup } from "./input-security-group.js";

export type ListInputSecurityGroupsResponse = {
  /** List of input security groups */
  inputSecurityGroups?: InputSecurityGroup[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInputSecurityGroupsResponseSchema: Schema<ListInputSecurityGroupsResponse> =
  s.object<ListInputSecurityGroupsResponse>(
    {
      inputSecurityGroups: s.optional(s.array(s.lazy(() => inputSecurityGroupSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        inputSecurityGroups: "InputSecurityGroups",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
