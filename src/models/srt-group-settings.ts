import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inputLossActionDropprogramSchema,
  type InputLossActionDropprogram,
} from "./input-loss-action-dropprogram.js";

export type SrtGroupSettings = {
  /**
   * Specifies behavior of last resort when input video is lost, and no more backup inputs are
   * available. When dropTs is selected the entire transport stream will stop being emitted. When
   * dropProgram is selected the program can be dropped from the transport stream (and replaced with
   * null packets to meet the TS bitrate requirement). Or, when emitProgram is chosen the transport
   * stream will continue to be produced normally with repeat frames, black frames, or slate frames
   * substituted for the absent input video.
   */
  inputLossAction?: InputLossActionDropprogram;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const srtGroupSettingsSchema: Schema<SrtGroupSettings> = s.object<SrtGroupSettings>(
  {
    inputLossAction: s.optional(s.lazy(() => inputLossActionDropprogramSchema)),
    _keysMap: {
      inputLossAction: "InputLossAction",
    },
  },
  { additionalProperties: s.json() },
);
