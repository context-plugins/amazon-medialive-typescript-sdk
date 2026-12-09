import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the multiplex. */
export const StateStartMultiplexResponse = {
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
export type StateStartMultiplexResponse =
  | (typeof StateStartMultiplexResponse)[keyof typeof StateStartMultiplexResponse]
  | (string & {});

export const stateStartMultiplexResponseSchema: EnumSchema<StateStartMultiplexResponse> =
  s.enumOf<StateStartMultiplexResponse>(StateStartMultiplexResponse);
