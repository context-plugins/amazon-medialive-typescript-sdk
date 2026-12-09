import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Codec, e.g. 'AVC' */
export const CodecReservationResourceSpecification = {
  Mpeg2: "MPEG2",
  Avc: "AVC",
  Hevc: "HEVC",
  Audio: "AUDIO",
  Link: "LINK",
  Av1: "AV1",
} as const;
export type CodecReservationResourceSpecification =
  | (typeof CodecReservationResourceSpecification)[keyof typeof CodecReservationResourceSpecification]
  | (string & {});

export const codecReservationResourceSpecificationSchema: EnumSchema<CodecReservationResourceSpecification> =
  s.enumOf<CodecReservationResourceSpecification>(CodecReservationResourceSpecification);
