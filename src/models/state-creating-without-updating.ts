import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the multiplex. */
export const StateCreatingWithoutUpdating = {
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
export type StateCreatingWithoutUpdating =
  | (typeof StateCreatingWithoutUpdating)[keyof typeof StateCreatingWithoutUpdating]
  | (string & {});

export const stateCreatingWithoutUpdatingSchema: EnumSchema<StateCreatingWithoutUpdating> =
  s.enumOf<StateCreatingWithoutUpdating>(StateCreatingWithoutUpdating);
