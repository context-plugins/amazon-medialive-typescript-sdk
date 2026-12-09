import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StateCreatingDetached = {
  Creating: "CREATING",
  Detached: "DETACHED",
  Attached: "ATTACHED",
  Deleting: "DELETING",
  Deleted: "DELETED",
} as const;
export type StateCreatingDetached =
  | (typeof StateCreatingDetached)[keyof typeof StateCreatingDetached]
  | (string & {});

export const stateCreatingDetachedSchema: EnumSchema<StateCreatingDetached> =
  s.enumOf<StateCreatingDetached>(StateCreatingDetached);
