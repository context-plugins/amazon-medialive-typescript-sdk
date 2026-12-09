import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies behavior of last resort when input video is lost, and no more backup inputs are
 * available. When dropTs is selected the entire transport stream will stop being emitted. When
 * dropProgram is selected the program can be dropped from the transport stream (and replaced with
 * null packets to meet the TS bitrate requirement). Or, when emitProgram is chosen the transport
 * stream will continue to be produced normally with repeat frames, black frames, or slate frames
 * substituted for the absent input video.
 */
export const InputLossActionDropprogram = {
  DropProgram: "DROP_PROGRAM",
  DropTs: "DROP_TS",
  EmitProgram: "EMIT_PROGRAM",
} as const;
export type InputLossActionDropprogram =
  | (typeof InputLossActionDropprogram)[keyof typeof InputLossActionDropprogram]
  | (string & {});

export const inputLossActionDropprogramSchema: EnumSchema<InputLossActionDropprogram> =
  s.enumOf<InputLossActionDropprogram>(InputLossActionDropprogram);
