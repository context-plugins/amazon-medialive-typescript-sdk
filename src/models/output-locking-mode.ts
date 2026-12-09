import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates how MediaLive pipelines are synchronized. PIPELINE_LOCKING - MediaLive will attempt to
 * synchronize the output of each pipeline to the other. EPOCH_LOCKING - MediaLive will attempt to
 * synchronize the output of each pipeline to the Unix epoch. DISABLED - MediaLive will not attempt
 * to synchronize the output of pipelines. We advise against disabling output locking because it has
 * negative side effects in most workflows. For more information, see the section about output
 * locking (pipeline locking) in the Medialive user guide.
 */
export const OutputLockingMode = {
  EpochLocking: "EPOCH_LOCKING",
  PipelineLocking: "PIPELINE_LOCKING",
  Disabled: "DISABLED",
} as const;
export type OutputLockingMode = (typeof OutputLockingMode)[keyof typeof OutputLockingMode] | (string & {});

export const outputLockingModeSchema: EnumSchema<OutputLockingMode> =
  s.enumOf<OutputLockingMode>(OutputLockingMode);
