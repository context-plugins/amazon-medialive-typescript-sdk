import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the SDI source is attached to an SDI input (IN_USE) or not (IDLE). */
export const StateIdleWithoutUpdating = {
  Idle: "IDLE",
  InUse: "IN_USE",
  Deleted: "DELETED",
} as const;
export type StateIdleWithoutUpdating =
  | (typeof StateIdleWithoutUpdating)[keyof typeof StateIdleWithoutUpdating]
  | (string & {});

export const stateIdleWithoutUpdatingSchema: EnumSchema<StateIdleWithoutUpdating> =
  s.enumOf<StateIdleWithoutUpdating>(StateIdleWithoutUpdating);
