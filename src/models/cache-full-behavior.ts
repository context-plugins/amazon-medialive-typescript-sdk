import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls behavior when content cache fills up. If remote origin server stalls the RTMP connection
 * and does not accept content fast enough the 'Media Cache' will fill up. When the cache reaches
 * the duration specified by cacheLength the cache will stop accepting new content. If set to
 * disconnectImmediately, the RTMP output will force a disconnect. Clear the media cache, and
 * reconnect after restartDelay seconds. If set to waitForServer, the RTMP output will wait up to 5
 * minutes to allow the origin server to begin accepting data again.
 */
export const CacheFullBehavior = {
  DisconnectImmediately: "DISCONNECT_IMMEDIATELY",
  WaitForServer: "WAIT_FOR_SERVER",
} as const;
export type CacheFullBehavior = (typeof CacheFullBehavior)[keyof typeof CacheFullBehavior] | (string & {});

export const cacheFullBehaviorSchema: EnumSchema<CacheFullBehavior> =
  s.enumOf<CacheFullBehavior>(CacheFullBehavior);
