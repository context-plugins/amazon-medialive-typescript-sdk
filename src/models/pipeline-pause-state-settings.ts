import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pipelineIdAwsElementalMediaLiveProdApiSchema,
  type PipelineIdAwsElementalMediaLiveProdApi,
} from "./pipeline-id-aws-elemental-media-live-prod-api.js";

export type PipelinePauseStateSettings = {
  /** Pipeline ID to pause ("PIPELINE_0" or "PIPELINE_1"). */
  pipelineId: PipelineIdAwsElementalMediaLiveProdApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelinePauseStateSettingsSchema: Schema<PipelinePauseStateSettings> =
  s.object<PipelinePauseStateSettings>(
    {
      pipelineId: pipelineIdAwsElementalMediaLiveProdApiSchema,
      _keysMap: {
        pipelineId: "PipelineId",
      },
    },
    { additionalProperties: s.json() },
  );
