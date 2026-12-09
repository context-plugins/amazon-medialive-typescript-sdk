import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Parameter that control output group behavior on input loss. */
export const InputLossAction = {
  EmitOutput: "EMIT_OUTPUT",
  PauseOutput: "PAUSE_OUTPUT",
} as const;
export type InputLossAction = (typeof InputLossAction)[keyof typeof InputLossAction] | (string & {});

export const inputLossActionSchema: EnumSchema<InputLossAction> = s.enumOf<InputLossAction>(InputLossAction);
