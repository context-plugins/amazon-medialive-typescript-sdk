import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Current state of reservation, e.g. 'ACTIVE' */
export const StateReservation = {
  Active: "ACTIVE",
  Expired: "EXPIRED",
  Canceled: "CANCELED",
  Deleted: "DELETED",
} as const;
export type StateReservation = (typeof StateReservation)[keyof typeof StateReservation] | (string & {});

export const stateReservationSchema: EnumSchema<StateReservation> =
  s.enumOf<StateReservation>(StateReservation);
