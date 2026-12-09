import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduleActionSettingsSchema, type ScheduleActionSettings } from "./schedule-action-settings.js";
import {
  scheduleActionStartSettingsSchema,
  type ScheduleActionStartSettings,
} from "./schedule-action-start-settings.js";

export type ScheduleAction = {
  /**
   * The name of the action, must be unique within the schedule. This name provides the main
   * reference to an action once it is added to the schedule. A name is unique if it is no longer in
   * the schedule. The schedule is automatically cleaned up to remove actions with a start time of
   * more than 1 hour ago (approximately) so at that point a name can be reused.
   */
  actionName: string;
  scheduleActionSettings: ScheduleActionSettings;
  scheduleActionStartSettings: ScheduleActionStartSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleActionSchema: Schema<ScheduleAction> = s.object<ScheduleAction>(
  {
    actionName: s.string(),
    scheduleActionSettings: scheduleActionSettingsSchema,
    scheduleActionStartSettings: scheduleActionStartSettingsSchema,
    _keysMap: {
      actionName: "ActionName",
      scheduleActionSettings: "ScheduleActionSettings",
      scheduleActionStartSettings: "ScheduleActionStartSettings",
    },
  },
  { additionalProperties: s.json() },
);
