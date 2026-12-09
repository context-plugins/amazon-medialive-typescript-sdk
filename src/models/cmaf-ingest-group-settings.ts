import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { additionalDestinationsSchema, type AdditionalDestinations } from "./additional-destinations.js";
import {
  cmafIngestCaptionLanguageMappingSchema,
  type CmafIngestCaptionLanguageMapping,
} from "./cmaf-ingest-caption-language-mapping.js";
import {
  cmafIngestWatermarkingSettingsSchema,
  type CmafIngestWatermarkingSettings,
} from "./cmaf-ingest-watermarking-settings.js";
import { id3BehaviorSchema, type Id3Behavior } from "./id3-behavior.js";
import { klvBehaviorSchema, type KlvBehavior } from "./klv-behavior.js";
import { nielsenId3BehaviorSchema, type NielsenId3Behavior } from "./nielsen-id3-behavior.js";
import { outputLocationRefSchema, type OutputLocationRef } from "./output-location-ref.js";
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

export type CmafIngestGroupSettings = {
  destination: OutputLocationRef;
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
  /** Number of milliseconds to delay the output from the second pipeline. */
  sendDelayMs?: number;
  /** If set to passthrough, passes any KLV data from the input source to this output. */
  klvBehavior?: KlvBehavior;
  /**
   * Change the modifier that MediaLive automatically adds to the Streams() name that identifies a
   * KLV track. The default is "klv", which means the default name will be Streams(klv.cmfm). Any
   * string you enter here will replace the "klv" string.\nThe modifier can only contain: numbers,
   * letters, plus (+), minus (-), underscore (_) and period (.) and has a maximum length of 100
   * characters.
   */
  klvNameModifier?: string;
  /**
   * Change the modifier that MediaLive automatically adds to the Streams() name that identifies a
   * Nielsen ID3 track. The default is "nid3", which means the default name will be
   * Streams(nid3.cmfm). Any string you enter here will replace the "nid3" string.\nThe modifier can
   * only contain: numbers, letters, plus (+), minus (-), underscore (_) and period (.) and has a
   * maximum length of 100 characters.
   */
  nielsenId3NameModifier?: string;
  /**
   * Change the modifier that MediaLive automatically adds to the Streams() name for a SCTE 35
   * track. The default is "scte", which means the default name will be Streams(scte.cmfm). Any
   * string you enter here will replace the "scte" string.\nThe modifier can only contain: numbers,
   * letters, plus (+), minus (-), underscore (_) and period (.) and has a maximum length of 100
   * characters.
   */
  scte35NameModifier?: string;
  /**
   * Set to ENABLED to enable ID3 metadata insertion. To include metadata, you configure other
   * parameters in the output group, or you add an ID3 action to the channel schedule.
   */
  id3Behavior?: Id3Behavior;
  /**
   * Change the modifier that MediaLive automatically adds to the Streams() name that identifies an
   * ID3 track. The default is "id3", which means the default name will be Streams(id3.cmfm). Any
   * string you enter here will replace the "id3" string.\nThe modifier can only contain: numbers,
   * letters, plus (+), minus (-), underscore (_) and period (.) and has a maximum length of 100
   * characters.
   */
  id3NameModifier?: string;
  /**
   * An array that identifies the languages in the four caption channels in the embedded captions.
   */
  captionLanguageMappings?: CmafIngestCaptionLanguageMapping[];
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
  additionalDestinations?: AdditionalDestinations[];
  watermarkingSettings?: CmafIngestWatermarkingSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cmafIngestGroupSettingsSchema: Schema<CmafIngestGroupSettings> =
  s.object<CmafIngestGroupSettings>(
    {
      destination: outputLocationRefSchema,
      nielsenId3Behavior: s.optional(s.lazy(() => nielsenId3BehaviorSchema)),
      scte35Type: s.optional(s.lazy(() => scte35TypeSchema)),
      segmentLength: s.optional(s.int()),
      segmentLengthUnits: s.optional(s.lazy(() => segmentLengthUnitsSchema)),
      sendDelayMs: s.optional(s.int()),
      klvBehavior: s.optional(s.lazy(() => klvBehaviorSchema)),
      klvNameModifier: s.optional(s.string()),
      nielsenId3NameModifier: s.optional(s.string()),
      scte35NameModifier: s.optional(s.string()),
      id3Behavior: s.optional(s.lazy(() => id3BehaviorSchema)),
      id3NameModifier: s.optional(s.string()),
      captionLanguageMappings: s.optional(s.array(s.lazy(() => cmafIngestCaptionLanguageMappingSchema))),
      timedMetadataId3Frame: s.optional(s.lazy(() => timedMetadataId3FrameVariantUuclwoSchema)),
      timedMetadataId3Period: s.optional(s.int()),
      timedMetadataPassthrough: s.optional(s.lazy(() => timedMetadataPassthroughSchema)),
      additionalDestinations: s.optional(s.array(s.lazy(() => additionalDestinationsSchema))),
      watermarkingSettings: s.optional(s.lazy(() => cmafIngestWatermarkingSettingsSchema)),
      _keysMap: {
        destination: "Destination",
        nielsenId3Behavior: "NielsenId3Behavior",
        scte35Type: "Scte35Type",
        segmentLength: "SegmentLength",
        segmentLengthUnits: "SegmentLengthUnits",
        sendDelayMs: "SendDelayMs",
        klvBehavior: "KlvBehavior",
        klvNameModifier: "KlvNameModifier",
        nielsenId3NameModifier: "NielsenId3NameModifier",
        scte35NameModifier: "Scte35NameModifier",
        id3Behavior: "Id3Behavior",
        id3NameModifier: "Id3NameModifier",
        captionLanguageMappings: "CaptionLanguageMappings",
        timedMetadataId3Frame: "TimedMetadataId3Frame",
        timedMetadataId3Period: "TimedMetadataId3Period",
        timedMetadataPassthrough: "TimedMetadataPassthrough",
        additionalDestinations: "AdditionalDestinations",
        watermarkingSettings: "WatermarkingSettings",
      },
    },
    { additionalProperties: s.json() },
  );
