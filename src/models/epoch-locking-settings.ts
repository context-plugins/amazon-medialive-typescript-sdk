import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EpochLockingSettings = {
  /**
   * Optional. Enter a value here to use a custom epoch, instead of the standard epoch (which
   * started at 1970-01-01T00:00:00 UTC). Specify the start time of the custom epoch, in
   * YYYY-MM-DDTHH:MM:SS in UTC. The time must be 2000-01-01T00:00:00 or later. Always set the MM:SS
   * portion to 00:00.
   */
  customEpoch?: string;
  /**
   * Optional. Enter a time for the jam sync. The default is midnight UTC. When epoch locking is
   * enabled, MediaLive performs a daily jam sync on every output encode to ensure timecodes don’t
   * diverge from the wall clock. The jam sync applies only to encodes with frame rate of 29.97 or
   * 59.94 FPS. To override, enter a time in HH:MM:SS in UTC. Always set the MM:SS portion to 00:00.
   */
  jamSyncTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const epochLockingSettingsSchema: Schema<EpochLockingSettings> = s.object<EpochLockingSettings>(
  {
    customEpoch: s.optional(s.string()),
    jamSyncTime: s.optional(s.string()),
    _keysMap: {
      customEpoch: "CustomEpoch",
      jamSyncTime: "JamSyncTime",
    },
  },
  { additionalProperties: s.json() },
);
