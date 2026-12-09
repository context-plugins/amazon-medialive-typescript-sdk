import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether to substitute a solid color or a slate into the output after input loss exceeds
 * blackFrameMsec.
 */
export const InputLossImageType = {
  Color: "COLOR",
  Slate: "SLATE",
} as const;
export type InputLossImageType = (typeof InputLossImageType)[keyof typeof InputLossImageType] | (string & {});

export const inputLossImageTypeSchema: EnumSchema<InputLossImageType> =
  s.enumOf<InputLossImageType>(InputLossImageType);
