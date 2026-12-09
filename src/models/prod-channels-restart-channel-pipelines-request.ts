import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pipelineIdSchema, type PipelineId } from "./pipeline-id.js";

export type ProdChannelsRestartChannelPipelinesRequest = {
  /** An array of pipelines to restart in this channel. Format PIPELINE_0 or PIPELINE_1. */
  pipelineIds?: PipelineId[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodChannelsRestartChannelPipelinesRequestSchema: Schema<ProdChannelsRestartChannelPipelinesRequest> =
  s.object<ProdChannelsRestartChannelPipelinesRequest>(
    {
      pipelineIds: s.optional(s.array(s.lazy(() => pipelineIdSchema))),
      _keysMap: {
        pipelineIds: "PipelineIds",
      },
    },
    { additionalProperties: s.json() },
  );
