import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The number of bits that compose the watermarking identifier to be embedded. */
export const WatermarkIdLength = {
  Id2048: "ID_2048",
  Id512: "ID_512",
} as const;
export type WatermarkIdLength = (typeof WatermarkIdLength)[keyof typeof WatermarkIdLength] | (string & {});

export const watermarkIdLengthSchema: EnumSchema<WatermarkIdLength> =
  s.enumOf<WatermarkIdLength>(WatermarkIdLength);
