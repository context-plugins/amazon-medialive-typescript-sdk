import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PipelineId = {
  Pipeline0: "PIPELINE_0",
  Pipeline1: "PIPELINE_1",
} as const;
export type PipelineId = (typeof PipelineId)[keyof typeof PipelineId] | (string & {});

export const pipelineIdSchema: EnumSchema<PipelineId> = s.enumOf<PipelineId>(PipelineId);
