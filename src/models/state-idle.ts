import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the Input Security Group. */
export const StateIdle = {
  Idle: "IDLE",
  InUse: "IN_USE",
  Updating: "UPDATING",
  Deleted: "DELETED",
} as const;
export type StateIdle = (typeof StateIdle)[keyof typeof StateIdle] | (string & {});

export const stateIdleSchema: EnumSchema<StateIdle> = s.enumOf<StateIdle>(StateIdle);
