import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the Network. Only MediaLive Anywhere can change the state. */
export const StateCreatingActiveIdle = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Idle: "IDLE",
  InUse: "IN_USE",
  Updating: "UPDATING",
  DeleteFailed: "DELETE_FAILED",
  Deleted: "DELETED",
} as const;
export type StateCreatingActiveIdle =
  | (typeof StateCreatingActiveIdle)[keyof typeof StateCreatingActiveIdle]
  | (string & {});

export const stateCreatingActiveIdleSchema: EnumSchema<StateCreatingActiveIdle> =
  s.enumOf<StateCreatingActiveIdle>(StateCreatingActiveIdle);
