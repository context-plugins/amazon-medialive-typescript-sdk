import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  srtCallerDecryptionRequestSchema,
  type SrtCallerDecryptionRequest,
} from "./srt-caller-decryption-request.js";

export type SrtCallerSourceRequest = {
  decryption?: SrtCallerDecryptionRequest;
  /**
   * The preferred latency (in milliseconds) for implementing packet loss and recovery. Packet
   * recovery is a key feature of SRT. Obtain this value from the operator at the upstream system.
   */
  minimumLatency?: number;
  /**
   * The IP address at the upstream system (the listener) that MediaLive (the caller) will connect
   * to.
   */
  srtListenerAddress?: string;
  /** The port at the upstream system (the listener) that MediaLive (the caller) will connect to. */
  srtListenerPort?: string;
  /**
   * This value is required if the upstream system uses this identifier because without it, the SRT
   * handshake between MediaLive (the caller) and the upstream system (the listener) might fail.
   */
  streamId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const srtCallerSourceRequestSchema: Schema<SrtCallerSourceRequest> = s.object<SrtCallerSourceRequest>(
  {
    decryption: s.optional(s.lazy(() => srtCallerDecryptionRequestSchema)),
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
