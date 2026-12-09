import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the action to synchronize the device configuration. If you change the configuration
 * of the input device (for example, the maximum bitrate), MediaLive sends the new data to the
 * device. The device might not update itself immediately. SYNCED means the device has updated its
 * configuration. SYNCING means that it has not updated its configuration.
 */
export const DeviceSettingsSyncState = {
  Synced: "SYNCED",
  Syncing: "SYNCING",
} as const;
export type DeviceSettingsSyncState =
  | (typeof DeviceSettingsSyncState)[keyof typeof DeviceSettingsSyncState]
  | (string & {});

export const deviceSettingsSyncStateSchema: EnumSchema<DeviceSettingsSyncState> =
  s.enumOf<DeviceSettingsSyncState>(DeviceSettingsSyncState);
