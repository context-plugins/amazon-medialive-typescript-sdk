import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Maximum bitrate, e.g. 'MAX_20_MBPS' */
export const MaximumBitrateReservationResourceSpecification = {
  Max10Mbps: "MAX_10_MBPS",
  Max20Mbps: "MAX_20_MBPS",
  Max50Mbps: "MAX_50_MBPS",
} as const;
export type MaximumBitrateReservationResourceSpecification =
  | (typeof MaximumBitrateReservationResourceSpecification)[keyof typeof MaximumBitrateReservationResourceSpecification]
  | (string & {});

export const maximumBitrateReservationResourceSpecificationSchema: EnumSchema<MaximumBitrateReservationResourceSpecification> =
  s.enumOf<MaximumBitrateReservationResourceSpecification>(MaximumBitrateReservationResourceSpecification);
