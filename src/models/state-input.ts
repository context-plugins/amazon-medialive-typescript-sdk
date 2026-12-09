import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StateInput = {
  Creating: "CREATING",
  Detached: "DETACHED",
  Attached: "ATTACHED",
  Deleting: "DELETING",
  Deleted: "DELETED",
} as const;
export type StateInput = (typeof StateInput)[keyof typeof StateInput] | (string & {});

export const stateInputSchema: EnumSchema<StateInput> = s.enumOf<StateInput>(StateInput);
