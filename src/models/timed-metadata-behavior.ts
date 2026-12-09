import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** When set to passthrough, timed metadata will be passed through from input to output. */
export const TimedMetadataBehavior = {
  NoPassthrough: "NO_PASSTHROUGH",
  Passthrough: "PASSTHROUGH",
} as const;
export type TimedMetadataBehavior =
  | (typeof TimedMetadataBehavior)[keyof typeof TimedMetadataBehavior]
  | (string & {});

export const timedMetadataBehaviorSchema: EnumSchema<TimedMetadataBehavior> =
  s.enumOf<TimedMetadataBehavior>(TimedMetadataBehavior);
