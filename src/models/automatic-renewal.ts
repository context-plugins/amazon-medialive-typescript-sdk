import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Automatic renewal status for the reservation */
export const AutomaticRenewal = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
  Unavailable: "UNAVAILABLE",
} as const;
export type AutomaticRenewal = (typeof AutomaticRenewal)[keyof typeof AutomaticRenewal] | (string & {});

export const automaticRenewalSchema: EnumSchema<AutomaticRenewal> =
  s.enumOf<AutomaticRenewal>(AutomaticRenewal);
