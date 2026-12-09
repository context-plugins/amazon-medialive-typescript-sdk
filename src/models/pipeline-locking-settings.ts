import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pipelineLockingMethodSchema, type PipelineLockingMethod } from "./pipeline-locking-method.js";

export type PipelineLockingSettings = {
  /**
   * The method to use to lock the video frames in the pipelines. sourceTimecode (default): Use the
   * timecode in the source. videoAlignment: Lock frames that the encoder identifies as having
   * matching content. If videoAlignment is selected, existing timecodes will not be used for any
   * locking decisions.
   */
  pipelineLockingMethod?: PipelineLockingMethod;
  /**
   * Optional. Only applies to CMAF Ingest Output Group and MediaPackage V2 Output Group Only. Enter
   * a value here to use a custom epoch, instead of the standard epoch (which started at
   * 1970-01-01T00:00:00 UTC). Specify the start time of the custom epoch, in YYYY-MM-DDTHH:MM:SS in
   * UTC. The time must be 2000-01-01T00:00:00 or later. Always set the MM:SS portion to 00:00.
   */
  customEpoch?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineLockingSettingsSchema: Schema<PipelineLockingSettings> =
  s.object<PipelineLockingSettings>(
    {
      pipelineLockingMethod: s.optional(s.lazy(() => pipelineLockingMethodSchema)),
      customEpoch: s.optional(s.string()),
      _keysMap: {
        pipelineLockingMethod: "PipelineLockingMethod",
        customEpoch: "CustomEpoch",
      },
    },
    { additionalProperties: s.json() },
  );
