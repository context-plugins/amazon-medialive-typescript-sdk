import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the input device. */
export const DeviceState = {
  Idle: "IDLE",
  Streaming: "STREAMING",
} as const;
export type DeviceState = (typeof DeviceState)[keyof typeof DeviceState] | (string & {});

export const deviceStateSchema: EnumSchema<DeviceState> = s.enumOf<DeviceState>(DeviceState);
