import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputSecurityGroupSchema, type InputSecurityGroup } from "./input-security-group.js";

export type UpdateInputSecurityGroupResponse = {
  securityGroup?: InputSecurityGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateInputSecurityGroupResponseSchema: Schema<UpdateInputSecurityGroupResponse> =
  s.object<UpdateInputSecurityGroupResponse>(
    {
      securityGroup: s.optional(s.lazy(() => inputSecurityGroupSchema)),
      _keysMap: {
        securityGroup: "SecurityGroup",
      },
    },
    { additionalProperties: s.json() },
  );
