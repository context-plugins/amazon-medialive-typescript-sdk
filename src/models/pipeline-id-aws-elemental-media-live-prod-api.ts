import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Pipeline ID to pause ("PIPELINE_0" or "PIPELINE_1"). */
export const PipelineIdAwsElementalMediaLiveProdApi = {
  Pipeline0: "PIPELINE_0",
  Pipeline1: "PIPELINE_1",
} as const;
export type PipelineIdAwsElementalMediaLiveProdApi =
  | (typeof PipelineIdAwsElementalMediaLiveProdApi)[keyof typeof PipelineIdAwsElementalMediaLiveProdApi]
  | (string & {});

export const pipelineIdAwsElementalMediaLiveProdApiSchema: EnumSchema<PipelineIdAwsElementalMediaLiveProdApi> =
  s.enumOf<PipelineIdAwsElementalMediaLiveProdApi>(PipelineIdAwsElementalMediaLiveProdApi);
