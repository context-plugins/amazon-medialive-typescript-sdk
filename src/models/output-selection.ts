import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * MANIFESTS_AND_SEGMENTS: Generates manifests (master manifest, if applicable, and media manifests)
 * for this output group. VARIANT_MANIFESTS_AND_SEGMENTS: Generates media manifests for this output
 * group, but not a master manifest. SEGMENTS_ONLY: Does not generate any manifests for this output
 * group.
 */
export const OutputSelection = {
  ManifestsAndSegments: "MANIFESTS_AND_SEGMENTS",
  SegmentsOnly: "SEGMENTS_ONLY",
  VariantManifestsAndSegments: "VARIANT_MANIFESTS_AND_SEGMENTS",
} as const;
export type OutputSelection = (typeof OutputSelection)[keyof typeof OutputSelection] | (string & {});

export const outputSelectionSchema: EnumSchema<OutputSelection> = s.enumOf<OutputSelection>(OutputSelection);
