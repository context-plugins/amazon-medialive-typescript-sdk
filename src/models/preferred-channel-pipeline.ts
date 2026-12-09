import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates which pipeline is preferred by the multiplex for program ingest. */
export const PreferredChannelPipeline = {
  CurrentlyActive: "CURRENTLY_ACTIVE",
  Pipeline0: "PIPELINE_0",
  Pipeline1: "PIPELINE_1",
} as const;
export type PreferredChannelPipeline =
  | (typeof PreferredChannelPipeline)[keyof typeof PreferredChannelPipeline]
  | (string & {});

export const preferredChannelPipelineSchema: EnumSchema<PreferredChannelPipeline> =
  s.enumOf<PreferredChannelPipeline>(PreferredChannelPipeline);
