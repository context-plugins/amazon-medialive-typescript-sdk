import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Include this parameter only if you want to change the mode. Specify the type of the SDI source:
 * SINGLE: The source is a single-link source. QUAD: The source is one part of a quad-link source.
 */
export const TypeProdSdiSourcesRequestUpdateSdiSource = {
  Single: "SINGLE",
  Quad: "QUAD",
} as const;
export type TypeProdSdiSourcesRequestUpdateSdiSource =
  | (typeof TypeProdSdiSourcesRequestUpdateSdiSource)[keyof typeof TypeProdSdiSourcesRequestUpdateSdiSource]
  | (string & {});

export const typeProdSdiSourcesRequestUpdateSdiSourceSchema: EnumSchema<TypeProdSdiSourcesRequestUpdateSdiSource> =
  s.enumOf<TypeProdSdiSourcesRequestUpdateSdiSource>(TypeProdSdiSourcesRequestUpdateSdiSource);
