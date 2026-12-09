import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceSchema, type Source } from "./source.js";

export type TimecodeConfig = {
  /**
   * Identifies the source for the timecode that will be associated with the events outputs.
   * -Embedded (embedded): Initialize the output timecode with timecode from the the source. If no
   * embedded timecode is detected in the source, the system falls back to using "Start at 0"
   * (zerobased). -System Clock (systemclock): Use the UTC time. -Start at 0 (zerobased): The time
   * of the first frame of the event will be 00:00:00:00.
   */
  source: Source;
  /**
   * Threshold in frames beyond which output timecode is resynchronized to the input timecode.
   * Discrepancies below this threshold are permitted to avoid unnecessary discontinuities in the
   * output timecode. No timecode sync when this is not specified.
   */
  syncThreshold?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timecodeConfigSchema: Schema<TimecodeConfig> = s.object<TimecodeConfig>(
  {
    source: sourceSchema,
    syncThreshold: s.optional(s.int()),
    _keysMap: {
      source: "Source",
      syncThreshold: "SyncThreshold",
    },
  },
  { additionalProperties: s.json() },
);
