import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the input device. */
export const TypeHd = {
  Hd: "HD",
  Uhd: "UHD",
} as const;
export type TypeHd = (typeof TypeHd)[keyof typeof TypeHd] | (string & {});

export const typeHdSchema: EnumSchema<TypeHd> = s.enumOf<TypeHd>(TypeHd);
