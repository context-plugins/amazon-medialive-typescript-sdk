import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Loop input if it is a file. This allows a file input to be streamed indefinitely. */
export const SourceEndBehavior = {
  Continue: "CONTINUE",
  Loop: "LOOP",
} as const;
export type SourceEndBehavior = (typeof SourceEndBehavior)[keyof typeof SourceEndBehavior] | (string & {});

export const sourceEndBehaviorSchema: EnumSchema<SourceEndBehavior> =
  s.enumOf<SourceEndBehavior>(SourceEndBehavior);
