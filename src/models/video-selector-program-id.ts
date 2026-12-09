import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VideoSelectorProgramId = {
  /**
   * Selects a specific program from within a multi-program transport stream. If the program doesn't
   * exist, the first program within the transport stream will be selected by default.
   */
  programId?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoSelectorProgramIdSchema: Schema<VideoSelectorProgramId> = s.object<VideoSelectorProgramId>(
  {
    programId: s.optional(s.int()),
    _keysMap: {
      programId: "ProgramId",
    },
  },
  { additionalProperties: s.json() },
);
