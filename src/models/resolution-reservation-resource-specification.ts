import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Resolution, e.g. 'HD' */
export const ResolutionReservationResourceSpecification = {
  Sd: "SD",
  Hd: "HD",
  Fhd: "FHD",
  Uhd: "UHD",
} as const;
export type ResolutionReservationResourceSpecification =
  | (typeof ResolutionReservationResourceSpecification)[keyof typeof ResolutionReservationResourceSpecification]
  | (string & {});

export const resolutionReservationResourceSpecificationSchema: EnumSchema<ResolutionReservationResourceSpecification> =
  s.enumOf<ResolutionReservationResourceSpecification>(ResolutionReservationResourceSpecification);
