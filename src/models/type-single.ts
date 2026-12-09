import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeSingle = {
  Single: "SINGLE",
  Quad: "QUAD",
} as const;
export type TypeSingle = (typeof TypeSingle)[keyof typeof TypeSingle] | (string & {});

export const typeSingleSchema: EnumSchema<TypeSingle> = s.enumOf<TypeSingle>(TypeSingle);
