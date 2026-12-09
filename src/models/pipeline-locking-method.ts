import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The method to use to lock the video frames in the pipelines. sourceTimecode (default): Use the
 * timecode in the source. videoAlignment: Lock frames that the encoder identifies as having
 * matching content. If videoAlignment is selected, existing timecodes will not be used for any
 * locking decisions.
 */
export const PipelineLockingMethod = {
  SourceTimecode: "SOURCE_TIMECODE",
  VideoAlignment: "VIDEO_ALIGNMENT",
} as const;
export type PipelineLockingMethod =
  | (typeof PipelineLockingMethod)[keyof typeof PipelineLockingMethod]
  | (string & {});

export const pipelineLockingMethodSchema: EnumSchema<PipelineLockingMethod> =
  s.enumOf<PipelineLockingMethod>(PipelineLockingMethod);
