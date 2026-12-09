import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * ENABLED: The master manifest (.m3u8 file) for each pipeline includes information about both
 * pipelines: first its own media files, then the media files of the other pipeline. This feature
 * allows playout device that support stale manifest detection to switch from one manifest to the
 * other, when the current manifest seems to be stale. There are still two destinations and two
 * master manifests, but both master manifests reference the media files from both pipelines.
 * DISABLED: The master manifest (.m3u8 file) for each pipeline includes information about its own
 * pipeline only. For an HLS output group
 */
export const RedundantManifest = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type RedundantManifest = (typeof RedundantManifest)[keyof typeof RedundantManifest] | (string & {});

export const redundantManifestSchema: EnumSchema<RedundantManifest> =
  s.enumOf<RedundantManifest>(RedundantManifest);
