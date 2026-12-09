import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StateStopChannelResponse = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Idle: "IDLE",
  Starting: "STARTING",
  Running: "RUNNING",
  Recovering: "RECOVERING",
  Stopping: "STOPPING",
  Deleting: "DELETING",
  Deleted: "DELETED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
} as const;
export type StateStopChannelResponse =
  | (typeof StateStopChannelResponse)[keyof typeof StateStopChannelResponse]
  | (string & {});

export const stateStopChannelResponseSchema: EnumSchema<StateStopChannelResponse> =
  s.enumOf<StateStopChannelResponse>(StateStopChannelResponse);
