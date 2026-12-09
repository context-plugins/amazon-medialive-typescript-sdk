import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpTransferModeHlsWebdavSettingsSchema,
  type HttpTransferModeHlsWebdavSettings,
} from "./http-transfer-mode-hls-webdav-settings.js";

export type HlsWebdavSettings = {
  /** Number of seconds to wait before retrying connection to the CDN if the connection is lost. */
  connectionRetryInterval?: number;
  /** Size in seconds of file cache for streaming outputs. */
  filecacheDuration?: number;
  /** Specify whether or not to use chunked transfer encoding to WebDAV. */
  httpTransferMode?: HttpTransferModeHlsWebdavSettings;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hlsWebdavSettingsSchema: Schema<HlsWebdavSettings> = s.object<HlsWebdavSettings>(
  {
    connectionRetryInterval: s.optional(s.int()),
    filecacheDuration: s.optional(s.int()),
    httpTransferMode: s.optional(s.lazy(() => httpTransferModeHlsWebdavSettingsSchema)),
    numRetries: s.optional(s.int()),
    restartDelay: s.optional(s.int()),
    _keysMap: {
      connectionRetryInterval: "ConnectionRetryInterval",
      filecacheDuration: "FilecacheDuration",
      httpTransferMode: "HttpTransferMode",
      numRetries: "NumRetries",
      restartDelay: "RestartDelay",
    },
  },
  { additionalProperties: s.json() },
);
