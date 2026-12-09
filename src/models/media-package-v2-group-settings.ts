import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { captionLanguageMappingSchema, type CaptionLanguageMapping } from "./caption-language-mapping.js";
import { id3BehaviorSchema, type Id3Behavior } from "./id3-behavior.js";
import { klvBehaviorSchema, type KlvBehavior } from "./klv-behavior.js";
import {
  mediaPackageAdditionalDestinationsSchema,
  type MediaPackageAdditionalDestinations,
} from "./media-package-additional-destinations.js";
import {
  mediaPackageV2WatermarkingSettingsSchema,
  type MediaPackageV2WatermarkingSettings,
} from "./media-package-v2-watermarking-settings.js";
import { nielsenId3BehaviorSchema, type NielsenId3Behavior } from "./nielsen-id3-behavior.js";
import { scte35TypeSchema, type Scte35Type } from "./scte35-type.js";
import { segmentLengthUnitsSchema, type SegmentLengthUnits } from "./segment-length-units.js";
import {
  timedMetadataId3FrameVariantUuclwoSchema,
  type TimedMetadataId3FrameVariantUuclwo,
} from "./timed-metadata-id3-frame-variant-uuclwo.js";
import {
  timedMetadataPassthroughSchema,
  type TimedMetadataPassthrough,
} from "./timed-metadata-passthrough.js";

export type MediaPackageV2GroupSettings = {
  /** Mapping of up to 4 caption channels to caption languages. */
  captionLanguageMappings?: CaptionLanguageMapping[];
  /**
   * Set to ENABLED to enable ID3 metadata insertion. To include metadata, you configure other
   * parameters in the output group, or you add an ID3 action to the channel schedule.
   */
  id3Behavior?: Id3Behavior;
  /** If set to passthrough, passes any KLV data from the input source to this output. */
  klvBehavior?: KlvBehavior;
  /**
   * If set to passthrough, Nielsen inaudible tones for media tracking will be detected in the input
   * audio and an equivalent ID3 tag will be inserted in the output.
   */
  nielsenId3Behavior?: NielsenId3Behavior;
  /**
   * SCTE-35 insertion type. Option "none" indicates that a SCTE-35 marker will not be inserted, nor
   * will an IDR be inserted at the SCTE-35 cue point, nor will the segment be segmented. Option
   * "scte35WithoutIdr" indicates that a SCTE-35 marker will be inserted to indicate the cue point,
   * but MediaLive will not insert an IDR on that frame nor will it introduce a new segment boundary
   * there if it wasn't already going to be one (this option is required for use with downstream
   * multiview bitstream stitching workflows). Option "scte35WithoutSegmentation" indicates that a
   * SCTE-35 marker will be inserted to
   */
  scte35Type?: Scte35Type;
  /**
   * The nominal duration of segments. The units are specified in SegmentLengthUnits. The segments
   * will end on the next keyframe after the specified duration, so the actual segment length might
   * be longer, and it might be a fraction of the units.
   */
  segmentLength?: number;
  /** Time unit for segment length parameter. */
  segmentLengthUnits?: SegmentLengthUnits;
  /**
   * Set to none if you don't want to insert a timecode in the output. Otherwise choose the frame
   * type for the timecode.
   */
  timedMetadataId3Frame?: TimedMetadataId3FrameVariantUuclwo;
  /**
   * If you set up to insert a timecode in the output, specify the frequency for the frame, in
   * seconds.
   */
  timedMetadataId3Period?: number;
  /** Set to enabled to pass through ID3 metadata from the input sources. */
  timedMetadataPassthrough?: TimedMetadataPassthrough;
  /** Optional an array of additional destinational HTTP destinations for the OutputGroup outputs */
  additionalDestinations?: MediaPackageAdditionalDestinations[];
  watermarkingSettings?: MediaPackageV2WatermarkingSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaPackageV2GroupSettingsSchema: Schema<MediaPackageV2GroupSettings> =
  s.object<MediaPackageV2GroupSettings>(
    {
      captionLanguageMappings: s.optional(s.array(s.lazy(() => captionLanguageMappingSchema))),
      id3Behavior: s.optional(s.lazy(() => id3BehaviorSchema)),
      klvBehavior: s.optional(s.lazy(() => klvBehaviorSchema)),
      nielsenId3Behavior: s.optional(s.lazy(() => nielsenId3BehaviorSchema)),
      scte35Type: s.optional(s.lazy(() => scte35TypeSchema)),
      segmentLength: s.optional(s.int()),
      segmentLengthUnits: s.optional(s.lazy(() => segmentLengthUnitsSchema)),
      timedMetadataId3Frame: s.optional(s.lazy(() => timedMetadataId3FrameVariantUuclwoSchema)),
      timedMetadataId3Period: s.optional(s.int()),
      timedMetadataPassthrough: s.optional(s.lazy(() => timedMetadataPassthroughSchema)),
      additionalDestinations: s.optional(s.array(s.lazy(() => mediaPackageAdditionalDestinationsSchema))),
      watermarkingSettings: s.optional(s.lazy(() => mediaPackageV2WatermarkingSettingsSchema)),
      _keysMap: {
        captionLanguageMappings: "CaptionLanguageMappings",
        id3Behavior: "Id3Behavior",
        klvBehavior: "KlvBehavior",
        nielsenId3Behavior: "NielsenId3Behavior",
        scte35Type: "Scte35Type",
        segmentLength: "SegmentLength",
        segmentLengthUnits: "SegmentLengthUnits",
        timedMetadataId3Frame: "TimedMetadataId3Frame",
        timedMetadataId3Period: "TimedMetadataId3Period",
        timedMetadataPassthrough: "TimedMetadataPassthrough",
        additionalDestinations: "AdditionalDestinations",
        watermarkingSettings: "WatermarkingSettings",
      },
    },
    { additionalProperties: s.json() },
  );
