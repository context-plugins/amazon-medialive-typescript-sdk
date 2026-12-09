import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputSecurityGroupSchema, type InputSecurityGroup } from "./input-security-group.js";

export type CreateInputSecurityGroupResponse = {
  securityGroup?: InputSecurityGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createInputSecurityGroupResponseSchema: Schema<CreateInputSecurityGroupResponse> =
  s.object<CreateInputSecurityGroupResponse>(
    {
      securityGroup: s.optional(s.lazy(() => inputSecurityGroupSchema)),
      _keysMap: {
        securityGroup: "SecurityGroup",
      },
    },
    { additionalProperties: s.json() },
  );
