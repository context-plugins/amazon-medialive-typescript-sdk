import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioDolbyEDecodeSchema, type AudioDolbyEDecode } from "./audio-dolby-edecode.js";
import { audioTrackSchema, type AudioTrack } from "./audio-track.js";

export type AudioTrackSelection = {
  /** Selects one or more unique audio tracks from within a source. */
  tracks: AudioTrack[];
  dolbyEDecode?: AudioDolbyEDecode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioTrackSelectionSchema: Schema<AudioTrackSelection> = s.object<AudioTrackSelection>(
  {
    tracks: s.array(s.lazy(() => audioTrackSchema)),
    dolbyEDecode: s.optional(s.lazy(() => audioDolbyEDecodeSchema)),
    _keysMap: {
      tracks: "Tracks",
      dolbyEDecode: "DolbyEDecode",
    },
  },
  { additionalProperties: s.json() },
);
