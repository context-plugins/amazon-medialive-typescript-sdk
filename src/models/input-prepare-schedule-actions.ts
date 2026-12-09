import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enables the Input Prepare feature. You can create Input Prepare actions in the schedule only if
 * this feature is enabled. If you disable the feature on an existing schedule, make sure that you
 * first delete all input prepare actions from the schedule.
 */
export const InputPrepareScheduleActions = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type InputPrepareScheduleActions =
  | (typeof InputPrepareScheduleActions)[keyof typeof InputPrepareScheduleActions]
  | (string & {});

export const inputPrepareScheduleActionsSchema: EnumSchema<InputPrepareScheduleActions> =
  s.enumOf<InputPrepareScheduleActions>(InputPrepareScheduleActions);
