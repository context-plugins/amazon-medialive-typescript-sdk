import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EnrichmentMethod = {
  Scte35ElementalInferenceQueryParams: "SCTE35_ELEMENTAL_INFERENCE_QUERY_PARAMS",
} as const;
export type EnrichmentMethod = (typeof EnrichmentMethod)[keyof typeof EnrichmentMethod] | (string & {});

export const enrichmentMethodSchema: EnumSchema<EnrichmentMethod> =
  s.enumOf<EnrichmentMethod>(EnrichmentMethod);
