import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StateStartChannelResponse = {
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
export type StateStartChannelResponse =
  | (typeof StateStartChannelResponse)[keyof typeof StateStartChannelResponse]
  | (string & {});

export const stateStartChannelResponseSchema: EnumSchema<StateStartChannelResponse> =
  s.enumOf<StateStartChannelResponse>(StateStartChannelResponse);
