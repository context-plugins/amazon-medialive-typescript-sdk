import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Four bit AFD value to write on all frames of video in the output stream. Only valid when
 * afdSignaling is set to 'Fixed'.
 */
export const FixedAfdVariantWhbnre = {
  Afd0000: "AFD_0000",
  Afd0010: "AFD_0010",
  Afd0011: "AFD_0011",
  Afd0100: "AFD_0100",
  Afd1000: "AFD_1000",
  Afd1001: "AFD_1001",
  Afd1010: "AFD_1010",
  Afd1011: "AFD_1011",
  Afd1101: "AFD_1101",
  Afd1110: "AFD_1110",
  Afd1111: "AFD_1111",
} as const;
export type FixedAfdVariantWhbnre =
  | (typeof FixedAfdVariantWhbnre)[keyof typeof FixedAfdVariantWhbnre]
  | (string & {});

export const fixedAfdVariantWhbnreSchema: EnumSchema<FixedAfdVariantWhbnre> =
  s.enumOf<FixedAfdVariantWhbnre>(FixedAfdVariantWhbnre);
