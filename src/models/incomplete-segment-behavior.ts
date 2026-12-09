import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to include the final (incomplete) segment in the media output when the pipeline
 * stops producing output because of a channel stop, a channel pause or a loss of input to the
 * pipeline. Auto means that MediaLive decides whether to include the final segment, depending on
 * the channel class and the types of output groups. Suppress means to never include the incomplete
 * segment. We recommend you choose Auto and let MediaLive control the behavior.
 */
export const IncompleteSegmentBehavior = {
  Auto: "AUTO",
  Suppress: "SUPPRESS",
} as const;
export type IncompleteSegmentBehavior =
  | (typeof IncompleteSegmentBehavior)[keyof typeof IncompleteSegmentBehavior]
  | (string & {});

export const incompleteSegmentBehaviorSchema: EnumSchema<IncompleteSegmentBehavior> =
  s.enumOf<IncompleteSegmentBehavior>(IncompleteSegmentBehavior);
