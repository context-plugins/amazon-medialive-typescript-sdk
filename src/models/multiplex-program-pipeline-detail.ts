import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MultiplexProgramPipelineDetail = {
  /**
   * Identifies the channel pipeline that is currently active for the pipeline (identified by
   * PipelineId) in the multiplex.
   */
  activeChannelPipeline?: string;
  /** Identifies a specific pipeline in the multiplex. */
  pipelineId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiplexProgramPipelineDetailSchema: Schema<MultiplexProgramPipelineDetail> =
  s.object<MultiplexProgramPipelineDetail>(
    {
      activeChannelPipeline: s.optional(s.string()),
      pipelineId: s.optional(s.string()),
      _keysMap: {
        activeChannelPipeline: "ActiveChannelPipeline",
        pipelineId: "PipelineId",
      },
    },
    { additionalProperties: s.json() },
  );
