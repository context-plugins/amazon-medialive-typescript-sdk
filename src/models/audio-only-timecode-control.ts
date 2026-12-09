import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If set to passthrough for an audio-only MS Smooth output, the fragment absolute time will be set
 * to the current timecode. This option does not write timecodes to the audio elementary stream.
 */
export const AudioOnlyTimecodeControl = {
  Passthrough: "PASSTHROUGH",
  UseConfiguredClock: "USE_CONFIGURED_CLOCK",
} as const;
export type AudioOnlyTimecodeControl =
  | (typeof AudioOnlyTimecodeControl)[keyof typeof AudioOnlyTimecodeControl]
  | (string & {});

export const audioOnlyTimecodeControlSchema: EnumSchema<AudioOnlyTimecodeControl> =
  s.enumOf<AudioOnlyTimecodeControl>(AudioOnlyTimecodeControl);
