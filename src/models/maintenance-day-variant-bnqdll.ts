import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose one day of the week for maintenance. The chosen day is used for all future maintenance
 * windows.
 */
export const MaintenanceDayVariantBnqdll = {
  Monday: "MONDAY",
  Tuesday: "TUESDAY",
  Wednesday: "WEDNESDAY",
  Thursday: "THURSDAY",
  Friday: "FRIDAY",
  Saturday: "SATURDAY",
  Sunday: "SUNDAY",
} as const;
export type MaintenanceDayVariantBnqdll =
  | (typeof MaintenanceDayVariantBnqdll)[keyof typeof MaintenanceDayVariantBnqdll]
  | (string & {});

export const maintenanceDayVariantBnqdllSchema: EnumSchema<MaintenanceDayVariantBnqdll> =
  s.enumOf<MaintenanceDayVariantBnqdll>(MaintenanceDayVariantBnqdll);
