import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FixedModeScheduleActionStartSettings = {
  /**
   * Start time for the action to start in the channel. (Not the time for the action to be added to
   * the schedule: actions are always added to the schedule immediately.) UTC format:
   * yyyy-mm-ddThh:mm:ss.nnnZ. All the letters are digits (for example, mm might be 01) except for
   * the two constants "T" for time and "Z" for "UTC format".
   */
  time: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fixedModeScheduleActionStartSettingsSchema: Schema<FixedModeScheduleActionStartSettings> =
  s.object<FixedModeScheduleActionStartSettings>(
    {
      time: s.string(),
      _keysMap: {
        time: "Time",
      },
    },
    { additionalProperties: s.json() },
  );
