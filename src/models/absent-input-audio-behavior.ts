import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to drop, output audio streams will be removed from the program if the selected input
 * audio stream is removed from the input. This allows the output audio configuration to dynamically
 * change based on input configuration. If this is set to encodeSilence, all output audio streams
 * will output encoded silence when not connected to an active input stream.
 */
export const AbsentInputAudioBehavior = {
  Drop: "DROP",
  EncodeSilence: "ENCODE_SILENCE",
} as const;
export type AbsentInputAudioBehavior =
  | (typeof AbsentInputAudioBehavior)[keyof typeof AbsentInputAudioBehavior]
  | (string & {});

export const absentInputAudioBehaviorSchema: EnumSchema<AbsentInputAudioBehavior> =
  s.enumOf<AbsentInputAudioBehavior>(AbsentInputAudioBehavior);
