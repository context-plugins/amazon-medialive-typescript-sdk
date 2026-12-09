import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Identifies the source for the SCTE-35 messages that MediaLive will ingest. Messages can be
 * ingested from the content segments (in the stream) or from tags in the playlist (the HLS
 * manifest). MediaLive ignores SCTE-35 information in the source that is not selected.
 */
export const Scte35Source = {
  Manifest: "MANIFEST",
  Segments: "SEGMENTS",
} as const;
export type Scte35Source = (typeof Scte35Source)[keyof typeof Scte35Source] | (string & {});

export const scte35SourceSchema: EnumSchema<Scte35Source> = s.enumOf<Scte35Source>(Scte35Source);
