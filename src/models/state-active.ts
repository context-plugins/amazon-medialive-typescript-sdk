import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Current state of reservation, e.g. 'ACTIVE' */
export const StateActive = {
  Active: "ACTIVE",
  Expired: "EXPIRED",
  Canceled: "CANCELED",
  Deleted: "DELETED",
} as const;
export type StateActive = (typeof StateActive)[keyof typeof StateActive] | (string & {});

export const stateActiveSchema: EnumSchema<StateActive> = s.enumOf<StateActive>(StateActive);
