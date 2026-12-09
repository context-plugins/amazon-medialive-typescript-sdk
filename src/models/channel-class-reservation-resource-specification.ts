import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Channel class, e.g. 'STANDARD' */
export const ChannelClassReservationResourceSpecification = {
  Standard: "STANDARD",
  SinglePipeline: "SINGLE_PIPELINE",
} as const;
export type ChannelClassReservationResourceSpecification =
  | (typeof ChannelClassReservationResourceSpecification)[keyof typeof ChannelClassReservationResourceSpecification]
  | (string & {});

export const channelClassReservationResourceSpecificationSchema: EnumSchema<ChannelClassReservationResourceSpecification> =
  s.enumOf<ChannelClassReservationResourceSpecification>(ChannelClassReservationResourceSpecification);
