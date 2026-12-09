import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Corresponds to SCTE-35 device_restrictions parameter. */
export const DeviceRestrictions = {
  None: "NONE",
  RestrictGroup0: "RESTRICT_GROUP0",
  RestrictGroup1: "RESTRICT_GROUP1",
  RestrictGroup2: "RESTRICT_GROUP2",
} as const;
export type DeviceRestrictions = (typeof DeviceRestrictions)[keyof typeof DeviceRestrictions] | (string & {});

export const deviceRestrictionsSchema: EnumSchema<DeviceRestrictions> =
  s.enumOf<DeviceRestrictions>(DeviceRestrictions);
