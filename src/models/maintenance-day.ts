import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The currently selected maintenance day. */
export const MaintenanceDay = {
  Monday: "MONDAY",
  Tuesday: "TUESDAY",
  Wednesday: "WEDNESDAY",
  Thursday: "THURSDAY",
  Friday: "FRIDAY",
  Saturday: "SATURDAY",
  Sunday: "SUNDAY",
} as const;
export type MaintenanceDay = (typeof MaintenanceDay)[keyof typeof MaintenanceDay] | (string & {});

export const maintenanceDaySchema: EnumSchema<MaintenanceDay> = s.enumOf<MaintenanceDay>(MaintenanceDay);
