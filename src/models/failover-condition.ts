import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failoverConditionSettingsSchema,
  type FailoverConditionSettings,
} from "./failover-condition-settings.js";

export type FailoverCondition = {
  failoverConditionSettings?: FailoverConditionSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failoverConditionSchema: Schema<FailoverCondition> = s.object<FailoverCondition>(
  {
    failoverConditionSettings: s.optional(s.lazy(() => failoverConditionSettingsSchema)),
    _keysMap: {
      failoverConditionSettings: "FailoverConditionSettings",
    },
  },
  { additionalProperties: s.json() },
);
