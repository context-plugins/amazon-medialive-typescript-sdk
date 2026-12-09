import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of software on the input device. */
export const DeviceUpdateStatus = {
  UpToDate: "UP_TO_DATE",
  NotUpToDate: "NOT_UP_TO_DATE",
  Updating: "UPDATING",
} as const;
export type DeviceUpdateStatus = (typeof DeviceUpdateStatus)[keyof typeof DeviceUpdateStatus] | (string & {});

export const deviceUpdateStatusSchema: EnumSchema<DeviceUpdateStatus> =
  s.enumOf<DeviceUpdateStatus>(DeviceUpdateStatus);
