import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionModeSchema, type ConnectionMode } from "./connection-mode.js";

export type SrtOutputDestinationSettings = {
  /** Arn used to extract the password from Secrets Manager */
  encryptionPassphraseSecretArn?: string;
  /** Stream id for SRT destinations (URLs of type srt://) */
  streamId?: string;
  /** A URL specifying a destination */
  url?: string;
  /**
   * Specifies the mode the output should use for connection establishment. CALLER mode requires
   * URL, LISTENER mode requires port.
   */
  connectionMode?: ConnectionMode;
  /**
   * Port number for listener mode connections (required when connectionMode is LISTENER, must not
   * be provided when connectionMode is CALLER).
   */
  listenerPort?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const srtOutputDestinationSettingsSchema: Schema<SrtOutputDestinationSettings> =
  s.object<SrtOutputDestinationSettings>(
    {
      encryptionPassphraseSecretArn: s.optional(s.string()),
      streamId: s.optional(s.string()),
      url: s.optional(s.string()),
      connectionMode: s.optional(s.lazy(() => connectionModeSchema)),
      listenerPort: s.optional(s.int()),
      _keysMap: {
        encryptionPassphraseSecretArn: "EncryptionPassphraseSecretArn",
        streamId: "StreamId",
        url: "Url",
        connectionMode: "ConnectionMode",
        listenerPort: "ListenerPort",
      },
    },
    { additionalProperties: s.json() },
  );
