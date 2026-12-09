import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mediaStoreStorageClassSchema, type MediaStoreStorageClass } from "./media-store-storage-class.js";

export type HlsMediaStoreSettings = {
  /** Number of seconds to wait before retrying connection to the CDN if the connection is lost. */
  connectionRetryInterval?: number;
  /** Size in seconds of file cache for streaming outputs. */
  filecacheDuration?: number;
  /**
   * When set to temporal, output files are stored in non-persistent memory for faster reading and
   * writing.
   */
  mediaStoreStorageClass?: MediaStoreStorageClass;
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

export const hlsMediaStoreSettingsSchema: Schema<HlsMediaStoreSettings> = s.object<HlsMediaStoreSettings>(
  {
    connectionRetryInterval: s.optional(s.int()),
    filecacheDuration: s.optional(s.int()),
    mediaStoreStorageClass: s.optional(s.lazy(() => mediaStoreStorageClassSchema)),
    numRetries: s.optional(s.int()),
    restartDelay: s.optional(s.int()),
    _keysMap: {
      connectionRetryInterval: "ConnectionRetryInterval",
      filecacheDuration: "FilecacheDuration",
      mediaStoreStorageClass: "MediaStoreStorageClass",
      numRetries: "NumRetries",
      restartDelay: "RestartDelay",
    },
  },
  { additionalProperties: s.json() },
);
