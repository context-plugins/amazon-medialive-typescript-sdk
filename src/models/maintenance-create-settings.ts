import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  maintenanceDayVariantBnqdllSchema,
  type MaintenanceDayVariantBnqdll,
} from "./maintenance-day-variant-bnqdll.js";

export type MaintenanceCreateSettings = {
  /**
   * Choose one day of the week for maintenance. The chosen day is used for all future maintenance
   * windows.
   */
  maintenanceDay?: MaintenanceDayVariantBnqdll;
  /**
   * Choose the hour that maintenance will start. The chosen time is used for all future maintenance
   * windows.
   */
  maintenanceStartTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const maintenanceCreateSettingsSchema: Schema<MaintenanceCreateSettings> =
  s.object<MaintenanceCreateSettings>(
    {
      maintenanceDay: s.optional(s.lazy(() => maintenanceDayVariantBnqdllSchema)),
      maintenanceStartTime: s.optional(s.string()),
      _keysMap: {
        maintenanceDay: "MaintenanceDay",
        maintenanceStartTime: "MaintenanceStartTime",
      },
    },
    { additionalProperties: s.json() },
  );
