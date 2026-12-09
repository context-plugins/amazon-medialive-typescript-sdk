import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adMarkerSchema, type AdMarker } from "./ad-marker.js";
import { captionLanguageMappingSchema, type CaptionLanguageMapping } from "./caption-language-mapping.js";
import { captionLanguageSettingSchema, type CaptionLanguageSetting } from "./caption-language-setting.js";
import { clientCacheSchema, type ClientCache } from "./client-cache.js";
import { codecSpecificationSchema, type CodecSpecification } from "./codec-specification.js";
import { directoryStructureSchema, type DirectoryStructure } from "./directory-structure.js";
import { discontinuityTagsSchema, type DiscontinuityTags } from "./discontinuity-tags.js";
import {
  encryptionTypeHlsGroupSettingsSchema,
  type EncryptionTypeHlsGroupSettings,
} from "./encryption-type-hls-group-settings.js";
import { hlsCdnSettingsSchema, type HlsCdnSettings } from "./hls-cdn-settings.js";
import { hlsId3SegmentTaggingSchema, type HlsId3SegmentTagging } from "./hls-id3-segment-tagging.js";
import { iFrameOnlyPlaylistsSchema, type IFrameOnlyPlaylists } from "./iframe-only-playlists.js";
import {
  incompleteSegmentBehaviorSchema,
  type IncompleteSegmentBehavior,
} from "./incomplete-segment-behavior.js";
import { inputLossActionSchema, type InputLossAction } from "./input-loss-action.js";
import { ivInManifestSchema, type IvInManifest } from "./iv-in-manifest.js";
import { ivSourceSchema, type IvSource } from "./iv-source.js";
import { keyProviderSettingsSchema, type KeyProviderSettings } from "./key-provider-settings.js";
import { manifestCompressionSchema, type ManifestCompression } from "./manifest-compression.js";
import { manifestDurationFormatSchema, type ManifestDurationFormat } from "./manifest-duration-format.js";
import { modeHlsGroupSettingsSchema, type ModeHlsGroupSettings } from "./mode-hls-group-settings.js";
import { outputLocationRefSchema, type OutputLocationRef } from "./output-location-ref.js";
import { outputSelectionSchema, type OutputSelection } from "./output-selection.js";
import { programDateTimeClockSchema, type ProgramDateTimeClock } from "./program-date-time-clock.js";
import { programDateTimeSchema, type ProgramDateTime } from "./program-date-time.js";
import { redundantManifestSchema, type RedundantManifest } from "./redundant-manifest.js";
import { segmentationModeSchema, type SegmentationMode } from "./segmentation-mode.js";
import { streamInfResolutionSchema, type StreamInfResolution } from "./stream-inf-resolution.js";
import { timedMetadataId3FrameSchema, type TimedMetadataId3Frame } from "./timed-metadata-id3-frame.js";
import { tsFileModeSchema, type TsFileMode } from "./ts-file-mode.js";

export type HlsGroupSettingsAwsElementalMediaLiveProdApi = {
  /**
   * Choose one or more ad marker types to pass SCTE35 signals through to this group of Apple HLS
   * outputs.
   */
  adMarkers?: AdMarker[];
  /**
   * A partial URI prefix that will be prepended to each output in the media .m3u8 file. Can be used
   * if base manifest is delivered from a different URL than the main .m3u8 file.
   */
  baseUrlContent?: string;
  /**
   * Optional. One value per output group. This field is required only if you are completing Base
   * URL content A, and the downstream system has notified you that the media files for pipeline 1
   * of all outputs are in a location different from the media files for pipeline 0.
   */
  baseUrlContent1?: string;
  /**
   * A partial URI prefix that will be prepended to each output in the media .m3u8 file. Can be used
   * if base manifest is delivered from a different URL than the main .m3u8 file.
   */
  baseUrlManifest?: string;
  /**
   * Optional. One value per output group. Complete this field only if you are completing Base URL
   * manifest A, and the downstream system has notified you that the child manifest files for
   * pipeline 1 of all outputs are in a location different from the child manifest files for
   * pipeline 0.
   */
  baseUrlManifest1?: string;
  /**
   * Mapping of up to 4 caption channels to caption languages. Is only meaningful if
   * captionLanguageSetting is set to "insert".
   */
  captionLanguageMappings?: CaptionLanguageMapping[];
  /**
   * Applies only to 608 Embedded output captions. insert: Include CLOSED-CAPTIONS lines in the
   * manifest. Specify at least one language in the CC1 Language Code field. One CLOSED-CAPTION line
   * is added for each Language Code you specify. Make sure to specify the languages in the order in
   * which they appear in the original source (if the source is embedded format) or the order of the
   * caption selectors (if the source is other than embedded). Otherwise, languages in the manifest
   * will not match up properly with the output captions. none: Include CLOSED-CAPTIONS=NONE line in
   * the manifest. omit: Omit any C
   */
  captionLanguageSetting?: CaptionLanguageSetting;
  /**
   * When set to "disabled", sets the #EXT-X-ALLOW-CACHE:no tag in the manifest, which prevents
   * clients from saving media segments for later replay.
   */
  clientCache?: ClientCache;
  /** Specification to use (RFC-6381 or the default RFC-4281) during m3u8 playlist generation. */
  codecSpecification?: CodecSpecification;
  /**
   * For use with encryptionType. This is a 128-bit, 16-byte hex value represented by a 32-character
   * text string. If ivSource is set to "explicit" then this parameter is required and is used as
   * the IV for encryption.
   */
  constantIv?: string;
  destination: OutputLocationRef;
  /** Place segments in subdirectories. */
  directoryStructure?: DirectoryStructure;
  /**
   * Specifies whether to insert EXT-X-DISCONTINUITY tags in the HLS child manifests for this output
   * group. Typically, choose Insert because these tags are required in the manifest (according to
   * the HLS specification) and serve an important purpose. Choose Never Insert only if the
   * downstream system is doing real-time failover (without using the MediaLive automatic failover
   * feature) and only if that downstream system has advised you to exclude the tags.
   */
  discontinuityTags?: DiscontinuityTags;
  /**
   * Encrypts the segments with the given encryption scheme. Exclude this parameter if no encryption
   * is desired.
   */
  encryptionType?: EncryptionTypeHlsGroupSettings;
  hlsCdnSettings?: HlsCdnSettings;
  /** State of HLS ID3 Segment Tagging */
  hlsId3SegmentTagging?: HlsId3SegmentTagging;
  /**
   * DISABLED: Do not create an I-frame-only manifest, but do create the master and media manifests
   * (according to the Output Selection field). STANDARD: Create an I-frame-only manifest for each
   * output that contains video, as well as the other manifests (according to the Output Selection
   * field). The I-frame manifest contains a #EXT-X-I-FRAMES-ONLY tag to indicate it is I-frame
   * only, and one or more #EXT-X-BYTERANGE entries identifying the I-frame position. For example,
   * #EXT-X-BYTERANGE:160364@1461888"
   */
  iFrameOnlyPlaylists?: IFrameOnlyPlaylists;
  /**
   * Specifies whether to include the final (incomplete) segment in the media output when the
   * pipeline stops producing output because of a channel stop, a channel pause or a loss of input
   * to the pipeline. Auto means that MediaLive decides whether to include the final segment,
   * depending on the channel class and the types of output groups. Suppress means to never include
   * the incomplete segment. We recommend you choose Auto and let MediaLive control the behavior.
   */
  incompleteSegmentBehavior?: IncompleteSegmentBehavior;
  /**
   * Applies only if Mode field is LIVE. Specifies the maximum number of segments in the media
   * manifest file. After this maximum, older segments are removed from the media manifest. This
   * number must be smaller than the number in the Keep Segments field.
   */
  indexNSegments?: number;
  /** Parameter that control output group behavior on input loss. */
  inputLossAction?: InputLossAction;
  /**
   * For use with encryptionType. The IV (Initialization Vector) is a 128-bit number used in
   * conjunction with the key for encrypting blocks. If set to "include", IV is listed in the
   * manifest, otherwise the IV is not in the manifest.
   */
  ivInManifest?: IvInManifest;
  /**
   * For use with encryptionType. The IV (Initialization Vector) is a 128-bit number used in
   * conjunction with the key for encrypting blocks. If this setting is "followsSegmentNumber", it
   * will cause the IV to change every segment (to match the segment number). If this is set to
   * "explicit", you must enter a constantIv value.
   */
  ivSource?: IvSource;
  /**
   * Applies only if Mode field is LIVE. Specifies the number of media segments to retain in the
   * destination directory. This number should be bigger than indexNSegments (Num segments). We
   * recommend (value = (2 x indexNsegments) + 1). If this "keep segments" number is too low, the
   * following might happen: the player is still reading a media manifest file that lists this
   * segment, but that segment has been removed from the destination directory (as directed by
   * indexNSegments). This situation would result in a 404 HTTP error on the player.
   */
  keepSegments?: number;
  /**
   * The value specifies how the key is represented in the resource identified by the URI. If
   * parameter is absent, an implicit value of "identity" is used. A reverse DNS string can also be
   * given.
   */
  keyFormat?: string;
  /**
   * Either a single positive integer version value or a slash delimited list of version values
   * (1/2/3).
   */
  keyFormatVersions?: string;
  keyProviderSettings?: KeyProviderSettings;
  /** When set to gzip, compresses HLS playlist. */
  manifestCompression?: ManifestCompression;
  /**
   * Indicates whether the output manifest should use floating point or integer values for segment
   * duration.
   */
  manifestDurationFormat?: ManifestDurationFormat;
  /**
   * Minimum length of MPEG-2 Transport Stream segments in seconds. When set, minimum segment length
   * is enforced by looking ahead and back within the specified range for a nearby avail and
   * extending the segment size if needed.
   */
  minSegmentLength?: number;
  /**
   * If "vod", all segments are indexed and kept permanently in the destination and manifest. If
   * "live", only the number segments specified in keepSegments and indexNSegments are kept; newer
   * segments replace older segments, which may prevent players from rewinding all the way to the
   * beginning of the event. VOD mode uses HLS EXT-X-PLAYLIST-TYPE of EVENT while the channel is
   * running, converting it to a "VOD" type manifest on completion of the stream.
   */
  mode?: ModeHlsGroupSettings;
  /**
   * MANIFESTS_AND_SEGMENTS: Generates manifests (master manifest, if applicable, and media
   * manifests) for this output group. VARIANT_MANIFESTS_AND_SEGMENTS: Generates media manifests for
   * this output group, but not a master manifest. SEGMENTS_ONLY: Does not generate any manifests
   * for this output group.
   */
  outputSelection?: OutputSelection;
  /**
   * Includes or excludes EXT-X-PROGRAM-DATE-TIME tag in .m3u8 manifest files. The value is
   * calculated using the program date time clock.
   */
  programDateTime?: ProgramDateTime;
  /**
   * Specifies the algorithm used to drive the HLS EXT-X-PROGRAM-DATE-TIME clock. Options include:
   * INITIALIZE_FROM_OUTPUT_TIMECODE: The PDT clock is initialized as a function of the first output
   * timecode, then incremented by the EXTINF duration of each encoded segment. SYSTEM_CLOCK: The
   * PDT clock is initialized as a function of the UTC wall clock, then incremented by the EXTINF
   * duration of each encoded segment. If the PDT clock diverges from the wall clock by more than
   * 500ms, it is resynchronized to the wall clock.
   */
  programDateTimeClock?: ProgramDateTimeClock;
  /** Period of insertion of EXT-X-PROGRAM-DATE-TIME entry, in seconds. */
  programDateTimePeriod?: number;
  /**
   * ENABLED: The master manifest (.m3u8 file) for each pipeline includes information about both
   * pipelines: first its own media files, then the media files of the other pipeline. This feature
   * allows playout device that support stale manifest detection to switch from one manifest to the
   * other, when the current manifest seems to be stale. There are still two destinations and two
   * master manifests, but both master manifests reference the media files from both pipelines.
   * DISABLED: The master manifest (.m3u8 file) for each pipeline includes information about its own
   * pipeline only. For an HLS output group
   */
  redundantManifest?: RedundantManifest;
  /**
   * Length of MPEG-2 Transport Stream segments to create in seconds. Note that segments will end on
   * the next keyframe after this duration, so actual segment length may be longer.
   */
  segmentLength?: number;
  /** useInputSegmentation has been deprecated. The configured segment size is always used. */
  segmentationMode?: SegmentationMode;
  /**
   * Number of segments to write to a subdirectory before starting a new one. directoryStructure
   * must be subdirectoryPerStream for this setting to have an effect.
   */
  segmentsPerSubdirectory?: number;
  /**
   * Include or exclude RESOLUTION attribute for video in EXT-X-STREAM-INF tag of variant manifest.
   */
  streamInfResolution?: StreamInfResolution;
  /** Indicates ID3 frame that has the timecode. */
  timedMetadataId3Frame?: TimedMetadataId3Frame;
  /** Timed Metadata interval in seconds. */
  timedMetadataId3Period?: number;
  /** Provides an extra millisecond delta offset to fine tune the timestamps. */
  timestampDeltaMilliseconds?: number;
  /**
   * SEGMENTED_FILES: Emit the program as segments - multiple .ts media files. SINGLE_FILE: Applies
   * only if Mode field is VOD. Emit the program as a single .ts media file. The media manifest
   * includes #EXT-X-BYTERANGE tags to index segments for playback. A typical use for this value is
   * when sending the output to AWS Elemental MediaConvert, which can accept only a single media
   * file. Playback while the channel is running is not guaranteed due to HTTP server caching.
   */
  tsFileMode?: TsFileMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hlsGroupSettingsAwsElementalMediaLiveProdApiSchema: Schema<HlsGroupSettingsAwsElementalMediaLiveProdApi> =
  s.object<HlsGroupSettingsAwsElementalMediaLiveProdApi>(
    {
      adMarkers: s.optional(s.array(s.lazy(() => adMarkerSchema))),
      baseUrlContent: s.optional(s.string()),
      baseUrlContent1: s.optional(s.string()),
      baseUrlManifest: s.optional(s.string()),
      baseUrlManifest1: s.optional(s.string()),
      captionLanguageMappings: s.optional(s.array(s.lazy(() => captionLanguageMappingSchema))),
      captionLanguageSetting: s.optional(s.lazy(() => captionLanguageSettingSchema)),
      clientCache: s.optional(s.lazy(() => clientCacheSchema)),
      codecSpecification: s.optional(s.lazy(() => codecSpecificationSchema)),
      constantIv: s.optional(s.string()),
      destination: outputLocationRefSchema,
      directoryStructure: s.optional(s.lazy(() => directoryStructureSchema)),
      discontinuityTags: s.optional(s.lazy(() => discontinuityTagsSchema)),
      encryptionType: s.optional(s.lazy(() => encryptionTypeHlsGroupSettingsSchema)),
      hlsCdnSettings: s.optional(s.lazy(() => hlsCdnSettingsSchema)),
      hlsId3SegmentTagging: s.optional(s.lazy(() => hlsId3SegmentTaggingSchema)),
      iFrameOnlyPlaylists: s.optional(s.lazy(() => iFrameOnlyPlaylistsSchema)),
      incompleteSegmentBehavior: s.optional(s.lazy(() => incompleteSegmentBehaviorSchema)),
      indexNSegments: s.optional(s.int()),
      inputLossAction: s.optional(s.lazy(() => inputLossActionSchema)),
      ivInManifest: s.optional(s.lazy(() => ivInManifestSchema)),
      ivSource: s.optional(s.lazy(() => ivSourceSchema)),
      keepSegments: s.optional(s.int()),
      keyFormat: s.optional(s.string()),
      keyFormatVersions: s.optional(s.string()),
      keyProviderSettings: s.optional(s.lazy(() => keyProviderSettingsSchema)),
      manifestCompression: s.optional(s.lazy(() => manifestCompressionSchema)),
      manifestDurationFormat: s.optional(s.lazy(() => manifestDurationFormatSchema)),
      minSegmentLength: s.optional(s.int()),
      mode: s.optional(s.lazy(() => modeHlsGroupSettingsSchema)),
      outputSelection: s.optional(s.lazy(() => outputSelectionSchema)),
      programDateTime: s.optional(s.lazy(() => programDateTimeSchema)),
      programDateTimeClock: s.optional(s.lazy(() => programDateTimeClockSchema)),
      programDateTimePeriod: s.optional(s.int()),
      redundantManifest: s.optional(s.lazy(() => redundantManifestSchema)),
      segmentLength: s.optional(s.int()),
      segmentationMode: s.optional(s.lazy(() => segmentationModeSchema)),
      segmentsPerSubdirectory: s.optional(s.int()),
      streamInfResolution: s.optional(s.lazy(() => streamInfResolutionSchema)),
      timedMetadataId3Frame: s.optional(s.lazy(() => timedMetadataId3FrameSchema)),
      timedMetadataId3Period: s.optional(s.int()),
      timestampDeltaMilliseconds: s.optional(s.int()),
      tsFileMode: s.optional(s.lazy(() => tsFileModeSchema)),
      _keysMap: {
        adMarkers: "AdMarkers",
        baseUrlContent: "BaseUrlContent",
        baseUrlContent1: "BaseUrlContent1",
        baseUrlManifest: "BaseUrlManifest",
        baseUrlManifest1: "BaseUrlManifest1",
        captionLanguageMappings: "CaptionLanguageMappings",
        captionLanguageSetting: "CaptionLanguageSetting",
        clientCache: "ClientCache",
        codecSpecification: "CodecSpecification",
        constantIv: "ConstantIv",
        destination: "Destination",
        directoryStructure: "DirectoryStructure",
        discontinuityTags: "DiscontinuityTags",
        encryptionType: "EncryptionType",
        hlsCdnSettings: "HlsCdnSettings",
        hlsId3SegmentTagging: "HlsId3SegmentTagging",
        iFrameOnlyPlaylists: "IFrameOnlyPlaylists",
        incompleteSegmentBehavior: "IncompleteSegmentBehavior",
        indexNSegments: "IndexNSegments",
        inputLossAction: "InputLossAction",
        ivInManifest: "IvInManifest",
        ivSource: "IvSource",
        keepSegments: "KeepSegments",
        keyFormat: "KeyFormat",
        keyFormatVersions: "KeyFormatVersions",
        keyProviderSettings: "KeyProviderSettings",
        manifestCompression: "ManifestCompression",
        manifestDurationFormat: "ManifestDurationFormat",
        minSegmentLength: "MinSegmentLength",
        mode: "Mode",
        outputSelection: "OutputSelection",
        programDateTime: "ProgramDateTime",
        programDateTimeClock: "ProgramDateTimeClock",
        programDateTimePeriod: "ProgramDateTimePeriod",
        redundantManifest: "RedundantManifest",
        segmentLength: "SegmentLength",
        segmentationMode: "SegmentationMode",
        segmentsPerSubdirectory: "SegmentsPerSubdirectory",
        streamInfResolution: "StreamInfResolution",
        timedMetadataId3Frame: "TimedMetadataId3Frame",
        timedMetadataId3Period: "TimedMetadataId3Period",
        timestampDeltaMilliseconds: "TimestampDeltaMilliseconds",
        tsFileMode: "TsFileMode",
      },
    },
    { additionalProperties: s.json() },
  );
