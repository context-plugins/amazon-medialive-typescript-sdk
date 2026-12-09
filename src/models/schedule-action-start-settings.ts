import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fixedModeScheduleActionStartSettingsSchema,
  type FixedModeScheduleActionStartSettings,
} from "./fixed-mode-schedule-action-start-settings.js";
import {
  followModeScheduleActionStartSettingsSchema,
  type FollowModeScheduleActionStartSettings,
} from "./follow-mode-schedule-action-start-settings.js";

export type ScheduleActionStartSettings = {
  fixedModeScheduleActionStartSettings?: FixedModeScheduleActionStartSettings;
  followModeScheduleActionStartSettings?: FollowModeScheduleActionStartSettings;
  immediateModeScheduleActionStartSettings?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleActionStartSettingsSchema: Schema<ScheduleActionStartSettings> =
  s.object<ScheduleActionStartSettings>(
    {
      fixedModeScheduleActionStartSettings: s.optional(
        s.lazy(() => fixedModeScheduleActionStartSettingsSchema),
      ),
      followModeScheduleActionStartSettings: s.optional(
        s.lazy(() => followModeScheduleActionStartSettingsSchema),
      ),
      immediateModeScheduleActionStartSettings: s.optional(s.record(s.string(), s.unknown())),
      _keysMap: {
        fixedModeScheduleActionStartSettings: "FixedModeScheduleActionStartSettings",
        followModeScheduleActionStartSettings: "FollowModeScheduleActionStartSettings",
        immediateModeScheduleActionStartSettings: "ImmediateModeScheduleActionStartSettings",
      },
    },
    { additionalProperties: s.json() },
  );
