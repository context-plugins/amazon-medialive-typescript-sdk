import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outputGroupSettingsSchema, type OutputGroupSettings } from "./output-group-settings.js";
import { outputSchema, type Output } from "./output.js";

export type OutputGroup = {
  /** Custom output group name optionally defined by the user. */
  name?: string;
  outputGroupSettings: OutputGroupSettings;
  outputs: Output[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputGroupSchema: Schema<OutputGroup> = s.object<OutputGroup>(
  {
    name: s.optional(s.string()),
    outputGroupSettings: outputGroupSettingsSchema,
    outputs: s.array(s.lazy(() => outputSchema)),
    _keysMap: {
      name: "Name",
      outputGroupSettings: "OutputGroupSettings",
      outputs: "Outputs",
    },
  },
  { additionalProperties: s.json() },
);
