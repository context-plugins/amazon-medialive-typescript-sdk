import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioTrackTypeSchema, type AudioTrackType } from "./audio-track-type.js";
import { inputLocationSchema, type InputLocation } from "./input-location.js";
import { segmentTypeSchema, type SegmentType } from "./segment-type.js";

export type AudioOnlyHlsSettings = {
  /** Specifies the group to which the audio Rendition belongs. */
  audioGroupId?: string;
  audioOnlyImage?: InputLocation;
  /**
   * Four types of audio-only tracks are supported: Audio-Only Variant Stream The client can play
   * back this audio-only stream instead of video in low-bandwidth scenarios. Represented as an
   * EXT-X-STREAM-INF in the HLS manifest. Alternate Audio, Auto Select, Default Alternate rendition
   * that the client should try to play back by default. Represented as an EXT-X-MEDIA in the HLS
   * manifest with DEFAULT=YES, AUTOSELECT=YES Alternate Audio, Auto Select, Not Default Alternate
   * rendition that the client may try to play back by default. Represented as an EXT-X-MEDIA in the
   * HLS manifest with DEFAULT=NO, AUTOSEL
   */
  audioTrackType?: AudioTrackType;
  /** Specifies the segment type. */
  segmentType?: SegmentType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioOnlyHlsSettingsSchema: Schema<AudioOnlyHlsSettings> = s.object<AudioOnlyHlsSettings>(
  {
    audioGroupId: s.optional(s.string()),
    audioOnlyImage: s.optional(s.lazy(() => inputLocationSchema)),
    audioTrackType: s.optional(s.lazy(() => audioTrackTypeSchema)),
    segmentType: s.optional(s.lazy(() => segmentTypeSchema)),
    _keysMap: {
      audioGroupId: "AudioGroupId",
      audioOnlyImage: "AudioOnlyImage",
      audioTrackType: "AudioTrackType",
      segmentType: "SegmentType",
    },
  },
  { additionalProperties: s.json() },
);
