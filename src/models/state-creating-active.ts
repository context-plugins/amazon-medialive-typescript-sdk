import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the Cluster. */
export const StateCreatingActive = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Active: "ACTIVE",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
  Deleted: "DELETED",
} as const;
export type StateCreatingActive =
  | (typeof StateCreatingActive)[keyof typeof StateCreatingActive]
  | (string & {});

export const stateCreatingActiveSchema: EnumSchema<StateCreatingActive> =
  s.enumOf<StateCreatingActive>(StateCreatingActive);
