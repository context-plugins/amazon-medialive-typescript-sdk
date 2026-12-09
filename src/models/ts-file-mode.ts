import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * SEGMENTED_FILES: Emit the program as segments - multiple .ts media files. SINGLE_FILE: Applies
 * only if Mode field is VOD. Emit the program as a single .ts media file. The media manifest
 * includes #EXT-X-BYTERANGE tags to index segments for playback. A typical use for this value is
 * when sending the output to AWS Elemental MediaConvert, which can accept only a single media file.
 * Playback while the channel is running is not guaranteed due to HTTP server caching.
 */
export const TsFileMode = {
  SegmentedFiles: "SEGMENTED_FILES",
  SingleFile: "SINGLE_FILE",
} as const;
export type TsFileMode = (typeof TsFileMode)[keyof typeof TsFileMode] | (string & {});

export const tsFileModeSchema: EnumSchema<TsFileMode> = s.enumOf<TsFileMode>(TsFileMode);
