import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the multiplex. */
export const StateStopMultiplexResponse = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Idle: "IDLE",
  Starting: "STARTING",
  Running: "RUNNING",
  Recovering: "RECOVERING",
  Stopping: "STOPPING",
  Deleting: "DELETING",
  Deleted: "DELETED",
} as const;
export type StateStopMultiplexResponse =
  | (typeof StateStopMultiplexResponse)[keyof typeof StateStopMultiplexResponse]
  | (string & {});

export const stateStopMultiplexResponseSchema: EnumSchema<StateStopMultiplexResponse> =
  s.enumOf<StateStopMultiplexResponse>(StateStopMultiplexResponse);
