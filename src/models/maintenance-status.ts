import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { maintenanceDaySchema, type MaintenanceDay } from "./maintenance-day.js";

export type MaintenanceStatus = {
  /** The currently selected maintenance day. */
  maintenanceDay?: MaintenanceDay;
  /** Maintenance is required by the displayed date and time. Date and time is in ISO. */
  maintenanceDeadline?: string;
  /** The currently scheduled maintenance date and time. Date and time is in ISO. */
  maintenanceScheduledDate?: string;
  /** The currently selected maintenance start time. Time is in UTC. */
  maintenanceStartTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const maintenanceStatusSchema: Schema<MaintenanceStatus> = s.object<MaintenanceStatus>(
  {
    maintenanceDay: s.optional(s.lazy(() => maintenanceDaySchema)),
    maintenanceDeadline: s.optional(s.string()),
    maintenanceScheduledDate: s.optional(s.string()),
    maintenanceStartTime: s.optional(s.string()),
    _keysMap: {
      maintenanceDay: "MaintenanceDay",
      maintenanceDeadline: "MaintenanceDeadline",
      maintenanceScheduledDate: "MaintenanceScheduledDate",
      maintenanceStartTime: "MaintenanceStartTime",
    },
  },
  { additionalProperties: s.json() },
);
