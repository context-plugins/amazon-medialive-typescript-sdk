import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { afdSignalingSchema, type AfdSignaling } from "./afd-signaling.js";
import { av1ColorSpaceSettingsSchema, type Av1ColorSpaceSettings } from "./av1-color-space-settings.js";
import { av1FilterSettingsSchema, type Av1FilterSettings } from "./av1-filter-settings.js";
import { bitDepthSchema, type BitDepth } from "./bit-depth.js";
import { fixedAfdSchema, type FixedAfd } from "./fixed-afd.js";
import { gopSizeUnitsSchema, type GopSizeUnits } from "./gop-size-units.js";
import { levelSchema, type Level } from "./level.js";
import { lookAheadRateControlSchema, type LookAheadRateControl } from "./look-ahead-rate-control.js";
import {
  rateControlModeAv1SettingsSchema,
  type RateControlModeAv1Settings,
} from "./rate-control-mode-av1-settings.js";
import { sceneChangeDetectSchema, type SceneChangeDetect } from "./scene-change-detect.js";
import { spatialAqSchema, type SpatialAq } from "./spatial-aq.js";
import { temporalAqSchema, type TemporalAq } from "./temporal-aq.js";
import { timecodeBurninSettingsSchema, type TimecodeBurninSettings } from "./timecode-burnin-settings.js";
import { timecodeInsertionSchema, type TimecodeInsertion } from "./timecode-insertion.js";

export type Av1Settings = {
  /**
   * Configures whether MediaLive will write AFD values into the video. AUTO: MediaLive will try to
   * preserve the input AFD value (in cases where multiple AFD values are valid). FIXED: the AFD
   * value will be the value configured in the fixedAfd parameter. NONE: MediaLive won't write AFD
   * into the video
   */
  afdSignaling?: AfdSignaling;
  /** The size of the buffer (HRD buffer model) in bits. */
  bufSize?: number;
  colorSpaceSettings?: Av1ColorSpaceSettings;
  /**
   * Complete this property only if you set the afdSignaling property to FIXED. Choose the AFD value
   * (4 bits) to write on all frames of the video encode.
   */
  fixedAfd?: FixedAfd;
  /** The denominator for the framerate. Framerate is a fraction, for example, 24000 / 1001. */
  framerateDenominator: number;
  /** The numerator for the framerate. Framerate is a fraction, for example, 24000 / 1001. */
  framerateNumerator: number;
  /**
   * The GOP size (keyframe interval). If GopSizeUnits is frames, GopSize must be a whole number and
   * must be greater than or equal to 1. If GopSizeUnits is seconds, GopSize must be greater than 0,
   * but it can be a decimal.
   */
  gopSize?: number;
  /**
   * Choose the units for the GOP size: FRAMES or SECONDS. For SECONDS, MediaLive converts the size
   * into a frame count at run time.
   */
  gopSizeUnits?: GopSizeUnits;
  /** Sets the level. This parameter is one of the properties of the encoding scheme for AV1. */
  level?: Level;
  /**
   * Sets the amount of lookahead. A value of LOW can decrease latency and memory usage. A value of
   * HIGH can produce better quality for certain content.
   */
  lookAheadRateControl?: LookAheadRateControl;
  /**
   * The maximum bitrate to assign. For recommendations, see the description for qvbrQualityLevel.
   */
  maxBitrate?: number;
  /**
   * Applies only if you enable SceneChangeDetect. Sets the interval between frames. This property
   * ensures a minimum separation between repeated (cadence) I-frames and any I-frames inserted by
   * scene change detection (SCD frames). Enter a number for the interval, measured in number of
   * frames. If an SCD frame and a cadence frame are closer than the specified number of frames,
   * MediaLive shrinks or stretches the GOP to include the SCD frame. Then normal cadence resumes in
   * the next GOP. For GOP stretch to succeed, you must enable LookAheadRateControl. Note that the
   * maximum GOP stretch = (GOP size) + (Mi
   */
  minIInterval?: number;
  /** The denominator for the output pixel aspect ratio (PAR). */
  parDenominator?: number;
  /** The numerator for the output pixel aspect ratio (PAR). */
  parNumerator?: number;
  /**
   * Controls the target quality for the video encode. With QVBR rate control mode, the final
   * quality is the target quality, constrained by the maxBitrate. Set values for the
   * qvbrQualityLevel property and maxBitrate property that suit your most important viewing
   * devices. To let MediaLive set the quality level (AUTO mode), leave the qvbrQualityLevel field
   * empty. In this case, MediaLive uses the maximum bitrate, and the quality follows from that:
   * more complex content might have a lower quality. Or set a target quality level and a maximum
   * bitrate. With more complex content, MediaLive will try to achie
   */
  qvbrQualityLevel?: number;
  /**
   * Controls whether MediaLive inserts I-frames when it detects a scene change. ENABLED or
   * DISABLED.
   */
  sceneChangeDetect?: SceneChangeDetect;
  timecodeBurninSettings?: TimecodeBurninSettings;
  /**
   * Average bitrate in bits/second. Required when the rate control mode is CBR. Not used for QVBR.
   */
  bitrate?: number;
  /**
   * Rate control mode. QVBR: Quality will match the specified quality level except when it is
   * constrained by the maximum bitrate. Recommended if you or your viewers pay for bandwidth. CBR:
   * Quality varies, depending on the video complexity. Recommended only if you distribute your
   * assets to devices that cannot handle variable bitrates.
   */
  rateControlMode?: RateControlModeAv1Settings;
  /**
   * Used for QVBR rate control mode only. Optional. Enter a minimum bitrate if you want to keep the
   * output bitrate about a threshold, in order to prevent the downstream system from de-allocating
   * network bandwidth for this output.
   */
  minBitrate?: number;
  /**
   * Spatial AQ makes adjustments within each frame based on spatial variation of content
   * complexity. Enabled: MediaLive will determine the appropriate level of spatial AQ to apply.
   * Disabled: No spatial AQ. For more information, see the topic about video adaptive quantization
   * in the MediaLive user guide.
   */
  spatialAq?: SpatialAq;
  /**
   * Temporal AQ makes adjustments within each frame based on variations in content complexity over
   * time. Enabled: MediaLive will determine the appropriate level of temporal AQ to apply.
   * Disabled: No temporal AQ. For more information, see the topic about video adaptive quantization
   * in the MediaLive user guide.
   */
  temporalAq?: TemporalAq;
  /**
   * Controls how MediaLive inserts timecodes into the video output encode. DISABLED: Do not insert
   * timecodes. METADATA_OBU: Include timecodes. MediaLive inserts timecode metadata based on the
   * timecode from the source specified in the Timecode Config property. The timecode metadata is a
   * metadata OBU (Open Bitstream Unit) of type METADATA_TYPE_TIMECODE, in accordance with
   * https://aomediacodec.github.io/av1-spec/#metadata-timecode-syntax.
   */
  timecodeInsertion?: TimecodeInsertion;
  /**
   * Specifies the bit depth for the output encode. Choose a value. Or leave the field empty to use
   * the default, which is 8 bit.
   */
  bitDepth?: BitDepth;
  filterSettings?: Av1FilterSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const av1SettingsSchema: Schema<Av1Settings> = s.object<Av1Settings>(
  {
    afdSignaling: s.optional(s.lazy(() => afdSignalingSchema)),
    bufSize: s.optional(s.int()),
    colorSpaceSettings: s.optional(s.lazy(() => av1ColorSpaceSettingsSchema)),
    fixedAfd: s.optional(s.lazy(() => fixedAfdSchema)),
    framerateDenominator: s.int(),
    framerateNumerator: s.int(),
    gopSize: s.optional(s.float64()),
    gopSizeUnits: s.optional(s.lazy(() => gopSizeUnitsSchema)),
    level: s.optional(s.lazy(() => levelSchema)),
    lookAheadRateControl: s.optional(s.lazy(() => lookAheadRateControlSchema)),
    maxBitrate: s.optional(s.int()),
    minIInterval: s.optional(s.int()),
    parDenominator: s.optional(s.int()),
    parNumerator: s.optional(s.int()),
    qvbrQualityLevel: s.optional(s.int()),
    sceneChangeDetect: s.optional(s.lazy(() => sceneChangeDetectSchema)),
    timecodeBurninSettings: s.optional(s.lazy(() => timecodeBurninSettingsSchema)),
    bitrate: s.optional(s.int()),
    rateControlMode: s.optional(s.lazy(() => rateControlModeAv1SettingsSchema)),
    minBitrate: s.optional(s.int()),
    spatialAq: s.optional(s.lazy(() => spatialAqSchema)),
    temporalAq: s.optional(s.lazy(() => temporalAqSchema)),
    timecodeInsertion: s.optional(s.lazy(() => timecodeInsertionSchema)),
    bitDepth: s.optional(s.lazy(() => bitDepthSchema)),
    filterSettings: s.optional(s.lazy(() => av1FilterSettingsSchema)),
    _keysMap: {
      afdSignaling: "AfdSignaling",
      bufSize: "BufSize",
      colorSpaceSettings: "ColorSpaceSettings",
      fixedAfd: "FixedAfd",
      framerateDenominator: "FramerateDenominator",
      framerateNumerator: "FramerateNumerator",
      gopSize: "GopSize",
      gopSizeUnits: "GopSizeUnits",
      level: "Level",
      lookAheadRateControl: "LookAheadRateControl",
      maxBitrate: "MaxBitrate",
      minIInterval: "MinIInterval",
      parDenominator: "ParDenominator",
      parNumerator: "ParNumerator",
      qvbrQualityLevel: "QvbrQualityLevel",
      sceneChangeDetect: "SceneChangeDetect",
      timecodeBurninSettings: "TimecodeBurninSettings",
      bitrate: "Bitrate",
      rateControlMode: "RateControlMode",
      minBitrate: "MinBitrate",
      spatialAq: "SpatialAq",
      temporalAq: "TemporalAq",
      timecodeInsertion: "TimecodeInsertion",
      bitDepth: "BitDepth",
      filterSettings: "FilterSettings",
    },
  },
  { additionalProperties: s.json() },
);
