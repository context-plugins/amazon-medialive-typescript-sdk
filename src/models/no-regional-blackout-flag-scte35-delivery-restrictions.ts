import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Corresponds to SCTE-35 no_regional_blackout_flag parameter. */
export const NoRegionalBlackoutFlagScte35DeliveryRestrictions = {
  RegionalBlackout: "REGIONAL_BLACKOUT",
  NoRegionalBlackout: "NO_REGIONAL_BLACKOUT",
} as const;
export type NoRegionalBlackoutFlagScte35DeliveryRestrictions =
  | (typeof NoRegionalBlackoutFlagScte35DeliveryRestrictions)[keyof typeof NoRegionalBlackoutFlagScte35DeliveryRestrictions]
  | (string & {});

export const noRegionalBlackoutFlagScte35DeliveryRestrictionsSchema: EnumSchema<NoRegionalBlackoutFlagScte35DeliveryRestrictions> =
  s.enumOf<NoRegionalBlackoutFlagScte35DeliveryRestrictions>(
    NoRegionalBlackoutFlagScte35DeliveryRestrictions,
  );
