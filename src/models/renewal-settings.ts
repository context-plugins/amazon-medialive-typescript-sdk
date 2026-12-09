import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { automaticRenewalSchema, type AutomaticRenewal } from "./automatic-renewal.js";

export type RenewalSettings = {
  /** Automatic renewal status for the reservation */
  automaticRenewal?: AutomaticRenewal;
  /** Count for the reservation renewal */
  renewalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const renewalSettingsSchema: Schema<RenewalSettings> = s.object<RenewalSettings>(
  {
    automaticRenewal: s.optional(s.lazy(() => automaticRenewalSchema)),
    renewalCount: s.optional(s.int()),
    _keysMap: {
      automaticRenewal: "AutomaticRenewal",
      renewalCount: "RenewalCount",
    },
  },
  { additionalProperties: s.json() },
);
