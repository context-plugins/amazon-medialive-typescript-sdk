import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  adaptiveQuantizationH265SettingsSchema,
  type AdaptiveQuantizationH265Settings,
} from "./adaptive-quantization-h265-settings.js";
import {
  afdSignalingVariantOrslyeSchema,
  type AfdSignalingVariantOrslye,
} from "./afd-signaling-variant-orslye.js";
import {
  alternativeTransferFunctionSchema,
  type AlternativeTransferFunction,
} from "./alternative-transfer-function.js";
import { colorMetadataSchema, type ColorMetadata } from "./color-metadata.js";
import { deblockingSchema, type Deblocking } from "./deblocking.js";
import { fixedAfdVariantWhbnreSchema, type FixedAfdVariantWhbnre } from "./fixed-afd-variant-whbnre.js";
import { flickerAqSchema, type FlickerAq } from "./flicker-aq.js";
import {
  gopBReferenceH265SettingsSchema,
  type GopBReferenceH265Settings,
} from "./gop-breference-h265-settings.js";
import {
  gopSizeUnitsVariantWrysmiSchema,
  type GopSizeUnitsVariantWrysmi,
} from "./gop-size-units-variant-wrysmi.js";
import { h265ColorSpaceSettingsSchema, type H265ColorSpaceSettings } from "./h265-color-space-settings.js";
import { h265FilterSettingsSchema, type H265FilterSettings } from "./h265-filter-settings.js";
import { levelH265SettingsSchema, type LevelH265Settings } from "./level-h265-settings.js";
import {
  lookAheadRateControlVariantYzykdbSchema,
  type LookAheadRateControlVariantYzykdb,
} from "./look-ahead-rate-control-variant-yzykdb.js";
import { mvOverPictureBoundariesSchema, type MvOverPictureBoundaries } from "./mv-over-picture-boundaries.js";
import { mvTemporalPredictorSchema, type MvTemporalPredictor } from "./mv-temporal-predictor.js";
import { profileH265SettingsSchema, type ProfileH265Settings } from "./profile-h265-settings.js";
import {
  rateControlModeH265SettingsSchema,
  type RateControlModeH265Settings,
} from "./rate-control-mode-h265-settings.js";
import { scanTypeSchema, type ScanType } from "./scan-type.js";
import {
  sceneChangeDetectH265SettingsSchema,
  type SceneChangeDetectH265Settings,
} from "./scene-change-detect-h265-settings.js";
import {
  subgopLengthH265SettingsSchema,
  type SubgopLengthH265Settings,
} from "./subgop-length-h265-settings.js";
import { tierSchema, type Tier } from "./tier.js";
import { tilePaddingSchema, type TilePadding } from "./tile-padding.js";
import { timecodeBurninSettingsSchema, type TimecodeBurninSettings } from "./timecode-burnin-settings.js";
import {
  timecodeInsertionPictimingseiSchema,
  type TimecodeInsertionPictimingsei,
} from "./timecode-insertion-pictimingsei.js";
import { treeblockSizeSchema, type TreeblockSize } from "./treeblock-size.js";

export type H265Settings = {
  /**
   * Enables or disables adaptive quantization (AQ), which is a technique MediaLive can apply to
   * video on a frame-by-frame basis to produce more compression without losing quality. There are
   * three types of adaptive quantization: spatial, temporal, and flicker. Flicker is the only type
   * that you can customize. We recommend that you set the field to Auto. For more information about
   * all the options, see the topic about video adaptive quantization in the MediaLive user guide.
   */
  adaptiveQuantization?: AdaptiveQuantizationH265Settings;
  /**
   * Indicates that AFD values will be written into the output stream. If afdSignaling is "auto",
   * the system will try to preserve the input AFD value (in cases where multiple AFD values are
   * valid). If set to "fixed", the AFD value will be the value configured in the fixedAfd
   * parameter.
   */
  afdSignaling?: AfdSignalingVariantOrslye;
  /**
   * Whether or not EML should insert an Alternative Transfer Function SEI message to support
   * backwards compatibility with non-HDR decoders and displays.
   */
  alternativeTransferFunction?: AlternativeTransferFunction;
  /**
   * Average bitrate in bits/second. Required when the rate control mode is VBR or CBR. Not used for
   * QVBR. In an MS Smooth output group, each output must have a unique value when its bitrate is
   * rounded down to the nearest multiple of 1000.
   */
  bitrate?: number;
  /** Size of buffer (HRD buffer model) in bits. */
  bufSize?: number;
  /** Includes colorspace metadata in the output. */
  colorMetadata?: ColorMetadata;
  colorSpaceSettings?: H265ColorSpaceSettings;
  filterSettings?: H265FilterSettings;
  /**
   * Four bit AFD value to write on all frames of video in the output stream. Only valid when
   * afdSignaling is set to 'Fixed'.
   */
  fixedAfd?: FixedAfdVariantWhbnre;
  /**
   * Flicker AQ makes adjustments within each frame to reduce flicker or 'pop' on I-frames. The
   * value to enter in this field depends on the value in the Adaptive quantization field. For more
   * information, see the topic about video adaptive quantization in the MediaLive user guide.
   */
  flickerAq?: FlickerAq;
  /** Framerate denominator. */
  framerateDenominator: number;
  /** Framerate numerator - framerate is a fraction, e.g. 24000 / 1001 = 23.976 fps. */
  framerateNumerator: number;
  /**
   * Frequency of closed GOPs. In streaming applications, it is recommended that this be set to 1 so
   * a decoder joining mid-stream will receive an IDR frame as quickly as possible. Setting this
   * value to 0 will break output segmenting.
   */
  gopClosedCadence?: number;
  /**
   * GOP size (keyframe interval) in units of either frames or seconds per gopSizeUnits. If
   * gopSizeUnits is frames, gopSize must be an integer and must be greater than or equal to 1. If
   * gopSizeUnits is seconds, gopSize must be greater than 0, but need not be an integer.
   */
  gopSize?: number;
  /**
   * Indicates if the gopSize is specified in frames or seconds. If seconds the system will convert
   * the gopSize into a frame count at run time.
   */
  gopSizeUnits?: GopSizeUnitsVariantWrysmi;
  /** H.265 Level. */
  level?: LevelH265Settings;
  /**
   * Amount of lookahead. A value of low can decrease latency and memory usage, while high can
   * produce better quality for certain content.
   */
  lookAheadRateControl?: LookAheadRateControlVariantYzykdb;
  /** For QVBR: See the tooltip for Quality level */
  maxBitrate?: number;
  /**
   * Only meaningful if sceneChangeDetect is set to enabled. Defaults to 5 if multiplex rate control
   * is used. Enforces separation between repeated (cadence) I-frames and I-frames inserted by Scene
   * Change Detection. If a scene change I-frame is within I-interval frames of a cadence I-frame,
   * the GOP is shrunk and/or stretched to the scene change I-frame. GOP stretch requires enabling
   * lookahead as well as setting I-interval. The normal cadence resumes for the next GOP. Note:
   * Maximum GOP stretch = GOP size + Min-I-interval - 1
   */
  minIInterval?: number;
  /** Pixel Aspect Ratio denominator. */
  parDenominator?: number;
  /** Pixel Aspect Ratio numerator. */
  parNumerator?: number;
  /** H.265 Profile. */
  profile?: ProfileH265Settings;
  /**
   * Controls the target quality for the video encode. Applies only when the rate control mode is
   * QVBR. Set values for the QVBR quality level field and Max bitrate field that suit your most
   * important viewing devices. Recommended values are: - Primary screen: Quality level: 8 to 10.
   * Max bitrate: 4M - PC or tablet: Quality level: 7. Max bitrate: 1.5M to 3M - Smartphone: Quality
   * level: 6. Max bitrate: 1M to 1.5M
   */
  qvbrQualityLevel?: number;
  /**
   * Rate control mode. QVBR: Quality will match the specified quality level except when it is
   * constrained by the maximum bitrate. Recommended if you or your viewers pay for bandwidth. CBR:
   * Quality varies, depending on the video complexity. Recommended only if you distribute your
   * assets to devices that cannot handle variable bitrates. Multiplex: This rate control mode is
   * only supported (and is required) when the video is being delivered to a MediaLive Multiplex in
   * which case the rate control configuration is controlled by the properties within the Multiplex
   * Program.
   */
  rateControlMode?: RateControlModeH265Settings;
  /** Sets the scan type of the output to progressive or top-field-first interlaced. */
  scanType?: ScanType;
  /** Scene change detection. */
  sceneChangeDetect?: SceneChangeDetectH265Settings;
  /**
   * Number of slices per picture. Must be less than or equal to the number of macroblock rows for
   * progressive pictures, and less than or equal to half the number of macroblock rows for
   * interlaced pictures. This field is optional; when no value is specified the encoder will choose
   * the number of slices based on encode resolution.
   */
  slices?: number;
  /** H.265 Tier. */
  tier?: Tier;
  /**
   * Determines how timecodes should be inserted into the video elementary stream. - 'disabled': Do
   * not include timecodes - 'picTimingSei': Pass through picture timing SEI messages from the
   * source specified in Timecode Config
   */
  timecodeInsertion?: TimecodeInsertionPictimingsei;
  timecodeBurninSettings?: TimecodeBurninSettings;
  /**
   * If you are setting up the picture as a tile, you must set this to "disabled". In all other
   * configurations, you typically enter "enabled".
   */
  mvOverPictureBoundaries?: MvOverPictureBoundaries;
  /**
   * If you are setting up the picture as a tile, you must set this to "disabled". In other
   * configurations, you typically enter "enabled".
   */
  mvTemporalPredictor?: MvTemporalPredictor;
  /**
   * Set this field to set up the picture as a tile. You must also set tileWidth. The tile height
   * must result in 22 or fewer rows in the frame. The tile width must result in 20 or fewer columns
   * in the frame. And finally, the product of the column count and row count must be 64 of less. If
   * the tile width and height are specified, MediaLive will override the video codec slices field
   * with a value that MediaLive calculates
   */
  tileHeight?: number;
  /**
   * Set to "padded" to force MediaLive to add padding to the frame, to obtain a frame that is a
   * whole multiple of the tile size. If you are setting up the picture as a tile, you must enter
   * "padded". In all other configurations, you typically enter "none".
   */
  tilePadding?: TilePadding;
  /** Set this field to set up the picture as a tile. See tileHeight for more information. */
  tileWidth?: number;
  /**
   * Select the tree block size used for encoding. If you enter "auto", the encoder will pick the
   * best size. If you are setting up the picture as a tile, you must set this to 32x32. In all
   * other configurations, you typically enter "auto".
   */
  treeblockSize?: TreeblockSize;
  /**
   * Sets the minimum QP. If you aren't familiar with quantization adjustment, leave the field
   * empty. MediaLive will apply an appropriate value.
   */
  minQp?: number;
  /**
   * Enable or disable the deblocking filter for this codec. The filter reduces blocking artifacts
   * at block boundaries, which improves overall video quality. If the filter is disabled, visible
   * block edges might appear in the output, especially at lower bitrates.
   */
  deblocking?: Deblocking;
  /**
   * Allows the encoder to use a B-Frame as a reference frame as well. ENABLED: B-frames will also
   * serve as reference frames. DISABLED: B-frames won't be reference frames. Must be DISABLED if
   * resolution is greater than 1080p or when using tiled hevc encoding.
   */
  gopBReference?: GopBReferenceH265Settings;
  /**
   * Sets the number of B-frames between reference frames. Set to 2 if resolution is greater than
   * 1080p or when using tiled hevc encoding.
   */
  gopNumBFrames?: number;
  /**
   * Used for QVBR rate control mode only. Optional. Enter a minimum bitrate if you want to keep the
   * output bitrate about a threshold, in order to prevent the downstream system from de-allocating
   * network bandwidth for this output.
   */
  minBitrate?: number;
  /**
   * Sets the number of B-frames in each sub-GOP. FIXED: Use the value in Num B-frames. DYNAMIC:
   * Optimizes the number of B-frames in each sub-GOP to improve visual quality. Must be FIXED if
   * resolution is greater than 1080p or when using tiled hevc encoding.
   */
  subgopLength?: SubgopLengthH265Settings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const h265SettingsSchema: Schema<H265Settings> = s.object<H265Settings>(
  {
    adaptiveQuantization: s.optional(s.lazy(() => adaptiveQuantizationH265SettingsSchema)),
    afdSignaling: s.optional(s.lazy(() => afdSignalingVariantOrslyeSchema)),
    alternativeTransferFunction: s.optional(s.lazy(() => alternativeTransferFunctionSchema)),
    bitrate: s.optional(s.int()),
    bufSize: s.optional(s.int()),
    colorMetadata: s.optional(s.lazy(() => colorMetadataSchema)),
    colorSpaceSettings: s.optional(s.lazy(() => h265ColorSpaceSettingsSchema)),
    filterSettings: s.optional(s.lazy(() => h265FilterSettingsSchema)),
    fixedAfd: s.optional(s.lazy(() => fixedAfdVariantWhbnreSchema)),
    flickerAq: s.optional(s.lazy(() => flickerAqSchema)),
    framerateDenominator: s.int(),
    framerateNumerator: s.int(),
    gopClosedCadence: s.optional(s.int()),
    gopSize: s.optional(s.float64()),
    gopSizeUnits: s.optional(s.lazy(() => gopSizeUnitsVariantWrysmiSchema)),
    level: s.optional(s.lazy(() => levelH265SettingsSchema)),
    lookAheadRateControl: s.optional(s.lazy(() => lookAheadRateControlVariantYzykdbSchema)),
    maxBitrate: s.optional(s.int()),
    minIInterval: s.optional(s.int()),
    parDenominator: s.optional(s.int()),
    parNumerator: s.optional(s.int()),
    profile: s.optional(s.lazy(() => profileH265SettingsSchema)),
    qvbrQualityLevel: s.optional(s.int()),
    rateControlMode: s.optional(s.lazy(() => rateControlModeH265SettingsSchema)),
    scanType: s.optional(s.lazy(() => scanTypeSchema)),
    sceneChangeDetect: s.optional(s.lazy(() => sceneChangeDetectH265SettingsSchema)),
    slices: s.optional(s.int()),
    tier: s.optional(s.lazy(() => tierSchema)),
    timecodeInsertion: s.optional(s.lazy(() => timecodeInsertionPictimingseiSchema)),
    timecodeBurninSettings: s.optional(s.lazy(() => timecodeBurninSettingsSchema)),
    mvOverPictureBoundaries: s.optional(s.lazy(() => mvOverPictureBoundariesSchema)),
    mvTemporalPredictor: s.optional(s.lazy(() => mvTemporalPredictorSchema)),
    tileHeight: s.optional(s.int()),
    tilePadding: s.optional(s.lazy(() => tilePaddingSchema)),
    tileWidth: s.optional(s.int()),
    treeblockSize: s.optional(s.lazy(() => treeblockSizeSchema)),
    minQp: s.optional(s.int()),
    deblocking: s.optional(s.lazy(() => deblockingSchema)),
    gopBReference: s.optional(s.lazy(() => gopBReferenceH265SettingsSchema)),
    gopNumBFrames: s.optional(s.int()),
    minBitrate: s.optional(s.int()),
    subgopLength: s.optional(s.lazy(() => subgopLengthH265SettingsSchema)),
    _keysMap: {
      adaptiveQuantization: "AdaptiveQuantization",
      afdSignaling: "AfdSignaling",
      alternativeTransferFunction: "AlternativeTransferFunction",
      bitrate: "Bitrate",
      bufSize: "BufSize",
      colorMetadata: "ColorMetadata",
      colorSpaceSettings: "ColorSpaceSettings",
      filterSettings: "FilterSettings",
      fixedAfd: "FixedAfd",
      flickerAq: "FlickerAq",
      framerateDenominator: "FramerateDenominator",
      framerateNumerator: "FramerateNumerator",
      gopClosedCadence: "GopClosedCadence",
      gopSize: "GopSize",
      gopSizeUnits: "GopSizeUnits",
      level: "Level",
      lookAheadRateControl: "LookAheadRateControl",
      maxBitrate: "MaxBitrate",
      minIInterval: "MinIInterval",
      parDenominator: "ParDenominator",
      parNumerator: "ParNumerator",
      profile: "Profile",
      qvbrQualityLevel: "QvbrQualityLevel",
      rateControlMode: "RateControlMode",
      scanType: "ScanType",
      sceneChangeDetect: "SceneChangeDetect",
      slices: "Slices",
      tier: "Tier",
      timecodeInsertion: "TimecodeInsertion",
      timecodeBurninSettings: "TimecodeBurninSettings",
      mvOverPictureBoundaries: "MvOverPictureBoundaries",
      mvTemporalPredictor: "MvTemporalPredictor",
      tileHeight: "TileHeight",
      tilePadding: "TilePadding",
      tileWidth: "TileWidth",
      treeblockSize: "TreeblockSize",
      minQp: "MinQp",
      deblocking: "Deblocking",
      gopBReference: "GopBReference",
      gopNumBFrames: "GopNumBFrames",
      minBitrate: "MinBitrate",
      subgopLength: "SubgopLength",
    },
  },
  { additionalProperties: s.json() },
);
