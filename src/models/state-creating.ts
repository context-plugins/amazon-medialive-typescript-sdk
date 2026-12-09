import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StateCreating = {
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
export type StateCreating = (typeof StateCreating)[keyof typeof StateCreating] | (string & {});

export const stateCreatingSchema: EnumSchema<StateCreating> = s.enumOf<StateCreating>(StateCreating);
