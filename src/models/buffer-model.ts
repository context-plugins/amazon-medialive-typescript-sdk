import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls the timing accuracy for output network traffic. Leave as MULTIPLEX to ensure accurate
 * network packet timing. Or set to NONE, which might result in lower latency but will result in
 * more variability in output network packet timing. This variability might cause interruptions,
 * jitter, or bursty behavior in your playback or receiving devices.
 */
export const BufferModel = {
  Multiplex: "MULTIPLEX",
  None: "NONE",
} as const;
export type BufferModel = (typeof BufferModel)[keyof typeof BufferModel] | (string & {});

export const bufferModelSchema: EnumSchema<BufferModel> = s.enumOf<BufferModel>(BufferModel);
