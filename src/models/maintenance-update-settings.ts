import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  maintenanceDayVariantBnqdllSchema,
  type MaintenanceDayVariantBnqdll,
} from "./maintenance-day-variant-bnqdll.js";

export type MaintenanceUpdateSettings = {
  /**
   * Choose one day of the week for maintenance. The chosen day is used for all future maintenance
   * windows.
   */
  maintenanceDay?: MaintenanceDayVariantBnqdll;
  /**
   * Choose a specific date for maintenance to occur. The chosen date is used for the next
   * maintenance window only.
   */
  maintenanceScheduledDate?: string;
  /**
   * Choose the hour that maintenance will start. The chosen time is used for all future maintenance
   * windows.
   */
  maintenanceStartTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const maintenanceUpdateSettingsSchema: Schema<MaintenanceUpdateSettings> =
  s.object<MaintenanceUpdateSettings>(
    {
      maintenanceDay: s.optional(s.lazy(() => maintenanceDayVariantBnqdllSchema)),
      maintenanceScheduledDate: s.optional(s.string()),
      maintenanceStartTime: s.optional(s.string()),
      _keysMap: {
        maintenanceDay: "MaintenanceDay",
        maintenanceScheduledDate: "MaintenanceScheduledDate",
        maintenanceStartTime: "MaintenanceStartTime",
      },
    },
    { additionalProperties: s.json() },
  );
