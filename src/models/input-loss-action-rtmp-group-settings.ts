import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls the behavior of this RTMP group if input becomes unavailable. - emitOutput: Emit a slate
 * until input returns. - pauseOutput: Stop transmitting data until input returns. This does not
 * close the underlying RTMP connection.
 */
export const InputLossActionRtmpGroupSettings = {
  EmitOutput: "EMIT_OUTPUT",
  PauseOutput: "PAUSE_OUTPUT",
} as const;
export type InputLossActionRtmpGroupSettings =
  | (typeof InputLossActionRtmpGroupSettings)[keyof typeof InputLossActionRtmpGroupSettings]
  | (string & {});

export const inputLossActionRtmpGroupSettingsSchema: EnumSchema<InputLossActionRtmpGroupSettings> =
  s.enumOf<InputLossActionRtmpGroupSettings>(InputLossActionRtmpGroupSettings);
