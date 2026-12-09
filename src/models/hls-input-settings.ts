import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scte35SourceSchema, type Scte35Source } from "./scte35-source.js";

export type HlsInputSettings = {
  /**
   * When specified the HLS stream with the m3u8 BANDWIDTH that most closely matches this value will
   * be chosen, otherwise the highest bandwidth stream in the m3u8 will be chosen. The bitrate is
   * specified in bits per second, as in an HLS manifest.
   */
  bandwidth?: number;
  /**
   * When specified, reading of the HLS input will begin this many buffer segments from the end
   * (most recently written segment). When not specified, the HLS input will begin with the first
   * segment specified in the m3u8.
   */
  bufferSegments?: number;
  /**
   * The number of consecutive times that attempts to read a manifest or segment must fail before
   * the input is considered unavailable.
   */
  retries?: number;
  /** The number of seconds between retries when an attempt to read a manifest or segment fails. */
  retryInterval?: number;
  /**
   * Identifies the source for the SCTE-35 messages that MediaLive will ingest. Messages can be
   * ingested from the content segments (in the stream) or from tags in the playlist (the HLS
   * manifest). MediaLive ignores SCTE-35 information in the source that is not selected.
   */
  scte35Source?: Scte35Source;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hlsInputSettingsSchema: Schema<HlsInputSettings> = s.object<HlsInputSettings>(
  {
    bandwidth: s.optional(s.int()),
    bufferSegments: s.optional(s.int()),
    retries: s.optional(s.int()),
    retryInterval: s.optional(s.int()),
    scte35Source: s.optional(s.lazy(() => scte35SourceSchema)),
    _keysMap: {
      bandwidth: "Bandwidth",
      bufferSegments: "BufferSegments",
      retries: "Retries",
      retryInterval: "RetryInterval",
      scte35Source: "Scte35Source",
    },
  },
  { additionalProperties: s.json() },
);
