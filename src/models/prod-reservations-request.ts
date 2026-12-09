import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { renewalSettingsSchema, type RenewalSettings } from "./renewal-settings.js";

export type ProdReservationsRequest = {
  /** Name of the reservation */
  name?: string;
  renewalSettings?: RenewalSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodReservationsRequestSchema: Schema<ProdReservationsRequest> =
  s.object<ProdReservationsRequest>(
    {
      name: s.optional(s.string()),
      renewalSettings: s.optional(s.lazy(() => renewalSettingsSchema)),
      _keysMap: {
        name: "Name",
        renewalSettings: "RenewalSettings",
      },
    },
    { additionalProperties: s.json() },
  );
