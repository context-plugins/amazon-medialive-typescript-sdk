import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  srtListenerDecryptionRequestSchema,
  type SrtListenerDecryptionRequest,
} from "./srt-listener-decryption-request.js";

export type SrtListenerSettingsRequest = {
  decryption: SrtListenerDecryptionRequest;
  /**
   * Required. The preferred latency in milliseconds for packet loss and recovery. Range 120-15000.
   */
  minimumLatency: number;
  /** Optional. The stream ID if the upstream system uses this identifier. */
  streamId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const srtListenerSettingsRequestSchema: Schema<SrtListenerSettingsRequest> =
  s.object<SrtListenerSettingsRequest>(
    {
      decryption: srtListenerDecryptionRequestSchema,
      minimumLatency: s.int(),
      streamId: s.optional(s.string()),
      _keysMap: {
        decryption: "Decryption",
        minimumLatency: "MinimumLatency",
        streamId: "StreamId",
      },
    },
    { additionalProperties: s.json() },
  );
