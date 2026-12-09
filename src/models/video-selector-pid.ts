import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VideoSelectorPid = {
  /** Selects a specific PID from within a video source. */
  pid?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoSelectorPidSchema: Schema<VideoSelectorPid> = s.object<VideoSelectorPid>(
  {
    pid: s.optional(s.int()),
    _keysMap: {
      pid: "Pid",
    },
  },
  { additionalProperties: s.json() },
);
