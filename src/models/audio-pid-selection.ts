import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioPidSchema, type AudioPid } from "./audio-pid.js";

export type AudioPidSelection = {
  /** Selects a specific PID from within a source. */
  pid: number;
  /**
   * Selects one or more unique PIDs from within a source. When using 'pids', you can specify
   * per-PID audio pre-mixer settings.
   */
  pids?: AudioPid[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioPidSelectionSchema: Schema<AudioPidSelection> = s.object<AudioPidSelection>(
  {
    pid: s.int(),
    pids: s.optional(s.array(s.lazy(() => audioPidSchema))),
    _keysMap: {
      pid: "Pid",
      pids: "Pids",
    },
  },
  { additionalProperties: s.json() },
);
