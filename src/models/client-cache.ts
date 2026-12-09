import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to "disabled", sets the #EXT-X-ALLOW-CACHE:no tag in the manifest, which prevents
 * clients from saving media segments for later replay.
 */
export const ClientCache = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type ClientCache = (typeof ClientCache)[keyof typeof ClientCache] | (string & {});

export const clientCacheSchema: EnumSchema<ClientCache> = s.enumOf<ClientCache>(ClientCache);
