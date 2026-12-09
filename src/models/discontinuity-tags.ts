import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to insert EXT-X-DISCONTINUITY tags in the HLS child manifests for this output
 * group. Typically, choose Insert because these tags are required in the manifest (according to the
 * HLS specification) and serve an important purpose. Choose Never Insert only if the downstream
 * system is doing real-time failover (without using the MediaLive automatic failover feature) and
 * only if that downstream system has advised you to exclude the tags.
 */
export const DiscontinuityTags = {
  Insert: "INSERT",
  NeverInsert: "NEVER_INSERT",
} as const;
export type DiscontinuityTags = (typeof DiscontinuityTags)[keyof typeof DiscontinuityTags] | (string & {});

export const discontinuityTagsSchema: EnumSchema<DiscontinuityTags> =
  s.enumOf<DiscontinuityTags>(DiscontinuityTags);
