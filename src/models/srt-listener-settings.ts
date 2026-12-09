import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { srtListenerDecryptionSchema, type SrtListenerDecryption } from "./srt-listener-decryption.js";

export type SrtListenerSettings = {
  decryption?: SrtListenerDecryption;
  /**
   * The preferred latency (in milliseconds) for implementing packet loss and recovery. Range
   * 120-15000.
   */
  minimumLatency?: number;
  /** The stream ID, if the upstream system uses this identifier. */
  streamId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const srtListenerSettingsSchema: Schema<SrtListenerSettings> = s.object<SrtListenerSettings>(
  {
    decryption: s.optional(s.lazy(() => srtListenerDecryptionSchema)),
    minimumLatency: s.optional(s.int()),
    streamId: s.optional(s.string()),
    _keysMap: {
      decryption: "Decryption",
      minimumLatency: "MinimumLatency",
      streamId: "StreamId",
    },
  },
  { additionalProperties: s.json() },
);
