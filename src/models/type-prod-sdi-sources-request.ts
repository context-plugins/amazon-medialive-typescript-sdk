import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the type of the SDI source: SINGLE: The source is a single-link source. QUAD: The source
 * is one part of a quad-link source.
 */
export const TypeProdSdiSourcesRequest = {
  Single: "SINGLE",
  Quad: "QUAD",
} as const;
export type TypeProdSdiSourcesRequest =
  | (typeof TypeProdSdiSourcesRequest)[keyof typeof TypeProdSdiSourcesRequest]
  | (string & {});

export const typeProdSdiSourcesRequestSchema: EnumSchema<TypeProdSdiSourcesRequest> =
  s.enumOf<TypeProdSdiSourcesRequest>(TypeProdSdiSourcesRequest);
