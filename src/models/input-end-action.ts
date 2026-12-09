import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the action to take when the current input completes (e.g. end-of-file). When
 * switchAndLoopInputs is configured the encoder will restart at the beginning of the first input.
 * When "none" is configured the encoder will transcode either black, a solid color, or a user
 * specified slate images per the "Input Loss Behavior" configuration until the next input switch
 * occurs (which is controlled through the Channel Schedule API).
 */
export const InputEndAction = {
  None: "NONE",
  SwitchAndLoopInputs: "SWITCH_AND_LOOP_INPUTS",
} as const;
export type InputEndAction = (typeof InputEndAction)[keyof typeof InputEndAction] | (string & {});

export const inputEndActionSchema: EnumSchema<InputEndAction> = s.enumOf<InputEndAction>(InputEndAction);
