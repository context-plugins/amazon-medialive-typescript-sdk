import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { httpTransferModeSchema, type HttpTransferMode } from "./http-transfer-mode.js";

export type HlsAkamaiSettings = {
  /** Number of seconds to wait before retrying connection to the CDN if the connection is lost. */
  connectionRetryInterval?: number;
  /** Size in seconds of file cache for streaming outputs. */
  filecacheDuration?: number;
  /**
   * Specify whether or not to use chunked transfer encoding to Akamai. User should contact Akamai
   * to enable this feature.
   */
  httpTransferMode?: HttpTransferMode;
  /**
   * Number of retry attempts that will be made before the Live Event is put into an error state.
   * Applies only if the CDN destination URI begins with "s3" or "mediastore". For other URIs, the
   * value is always 3.
   */
  numRetries?: number;
  /**
   * If a streaming output fails, number of seconds to wait until a restart is initiated. A value of
   * 0 means never restart.
   */
  restartDelay?: number;
  /** Salt for authenticated Akamai. */
  salt?: string;
  /** Token parameter for authenticated akamai. If not specified, _gda_ is used. */
  token?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hlsAkamaiSettingsSchema: Schema<HlsAkamaiSettings> = s.object<HlsAkamaiSettings>(
  {
    connectionRetryInterval: s.optional(s.int()),
    filecacheDuration: s.optional(s.int()),
    httpTransferMode: s.optional(s.lazy(() => httpTransferModeSchema)),
    numRetries: s.optional(s.int()),
    restartDelay: s.optional(s.int()),
    salt: s.optional(s.string()),
    token: s.optional(s.string()),
    _keysMap: {
      connectionRetryInterval: "ConnectionRetryInterval",
      filecacheDuration: "FilecacheDuration",
      httpTransferMode: "HttpTransferMode",
      numRetries: "NumRetries",
      restartDelay: "RestartDelay",
      salt: "Salt",
      token: "Token",
    },
  },
  { additionalProperties: s.json() },
);
