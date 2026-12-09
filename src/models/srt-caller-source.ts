import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { srtCallerDecryptionSchema, type SrtCallerDecryption } from "./srt-caller-decryption.js";

export type SrtCallerSource = {
  decryption?: SrtCallerDecryption;
  /**
   * The preferred latency (in milliseconds) for implementing packet loss and recovery. Packet
   * recovery is a key feature of SRT.
   */
  minimumLatency?: number;
  /**
   * The IP address at the upstream system (the listener) that MediaLive (the caller) connects to.
   */
  srtListenerAddress?: string;
  /** The port at the upstream system (the listener) that MediaLive (the caller) connects to. */
  srtListenerPort?: string;
  /** The stream ID, if the upstream system uses this identifier. */
  streamId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const srtCallerSourceSchema: Schema<SrtCallerSource> = s.object<SrtCallerSource>(
  {
    decryption: s.optional(s.lazy(() => srtCallerDecryptionSchema)),
    minimumLatency: s.optional(s.int()),
    srtListenerAddress: s.optional(s.string()),
    srtListenerPort: s.optional(s.string()),
    streamId: s.optional(s.string()),
    _keysMap: {
      decryption: "Decryption",
      minimumLatency: "MinimumLatency",
      srtListenerAddress: "SrtListenerAddress",
      srtListenerPort: "SrtListenerPort",
      streamId: "StreamId",
    },
  },
  { additionalProperties: s.json() },
);
