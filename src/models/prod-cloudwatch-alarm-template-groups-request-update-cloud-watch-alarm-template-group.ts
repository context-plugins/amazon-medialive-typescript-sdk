import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProdCloudwatchAlarmTemplateGroupsRequestUpdateCloudWatchAlarmTemplateGroup = {
  /** A resource's optional description. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodCloudwatchAlarmTemplateGroupsRequestUpdateCloudWatchAlarmTemplateGroupSchema: Schema<ProdCloudwatchAlarmTemplateGroupsRequestUpdateCloudWatchAlarmTemplateGroup> =
  s.object<ProdCloudwatchAlarmTemplateGroupsRequestUpdateCloudWatchAlarmTemplateGroup>(
    {
      description: s.optional(s.string()),
      _keysMap: {
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
