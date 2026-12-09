import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Force a reboot of an input device. If the device is streaming, it will stop streaming and begin
 * rebooting within a few seconds of sending the command. If the device was streaming prior to the
 * reboot, the device will resume streaming when the reboot completes.
 */
export const Force = {
  No: "NO",
  Yes: "YES",
} as const;
export type Force = (typeof Force)[keyof typeof Force] | (string & {});

export const forceSchema: EnumSchema<Force> = s.enumOf<Force>(Force);
