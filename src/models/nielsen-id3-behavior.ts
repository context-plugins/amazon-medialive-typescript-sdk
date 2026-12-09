import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If set to passthrough, Nielsen inaudible tones for media tracking will be detected in the input
 * audio and an equivalent ID3 tag will be inserted in the output.
 */
export const NielsenId3Behavior = {
  NoPassthrough: "NO_PASSTHROUGH",
  Passthrough: "PASSTHROUGH",
} as const;
export type NielsenId3Behavior = (typeof NielsenId3Behavior)[keyof typeof NielsenId3Behavior] | (string & {});

export const nielsenId3BehaviorSchema: EnumSchema<NielsenId3Behavior> =
  s.enumOf<NielsenId3Behavior>(NielsenId3Behavior);
