import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  adaptiveQuantizationMpeg2SettingsSchema,
  type AdaptiveQuantizationMpeg2Settings,
} from "./adaptive-quantization-mpeg2-settings.js";
import {
  afdSignalingMpeg2SettingsSchema,
  type AfdSignalingMpeg2Settings,
} from "./afd-signaling-mpeg2-settings.js";
import {
  colorMetadataMpeg2SettingsSchema,
  type ColorMetadataMpeg2Settings,
} from "./color-metadata-mpeg2-settings.js";
import { colorSpaceSchema, type ColorSpace } from "./color-space.js";
import { displayAspectRatioSchema, type DisplayAspectRatio } from "./display-aspect-ratio.js";
import { fixedAfdMpeg2SettingsSchema, type FixedAfdMpeg2Settings } from "./fixed-afd-mpeg2-settings.js";
import {
  gopSizeUnitsMpeg2SettingsSchema,
  type GopSizeUnitsMpeg2Settings,
} from "./gop-size-units-mpeg2-settings.js";
import { mpeg2FilterSettingsSchema, type Mpeg2FilterSettings } from "./mpeg2-filter-settings.js";
import { scanTypeMpeg2SettingsSchema, type ScanTypeMpeg2Settings } from "./scan-type-mpeg2-settings.js";
import {
  subgopLengthMpeg2SettingsSchema,
  type SubgopLengthMpeg2Settings,
} from "./subgop-length-mpeg2-settings.js";
import { timecodeBurninSettingsSchema, type TimecodeBurninSettings } from "./timecode-burnin-settings.js";
import {
  timecodeInsertionMpeg2SettingsSchema,
  type TimecodeInsertionMpeg2Settings,
} from "./timecode-insertion-mpeg2-settings.js";

export type Mpeg2Settings = {
  /**
   * Choose Off to disable adaptive quantization. Or choose another value to enable the quantizer
   * and set its strength. The strengths are: Auto, Off, Low, Medium, High. When you enable this
   * field, MediaLive allows intra-frame quantizers to vary, which might improve visual quality.
   */
  adaptiveQuantization?: AdaptiveQuantizationMpeg2Settings;
  /**
   * Indicates the AFD values that MediaLive will write into the video encode. If you do not know
   * what AFD signaling is, or if your downstream system has not given you guidance, choose AUTO.
   * AUTO: MediaLive will try to preserve the input AFD value (in cases where multiple AFD values
   * are valid). FIXED: MediaLive will use the value you specify in fixedAFD.
   */
  afdSignaling?: AfdSignalingMpeg2Settings;
  /**
   * Specifies whether to include the color space metadata. The metadata describes the color space
   * that applies to the video (the colorSpace field). We recommend that you insert the metadata.
   */
  colorMetadata?: ColorMetadataMpeg2Settings;
  /**
   * Choose the type of color space conversion to apply to the output. For detailed information on
   * setting up both the input and the output to obtain the desired color space in the output, see
   * the section on \"MediaLive Features - Video - color space\" in the MediaLive User Guide.
   * PASSTHROUGH: Keep the color space of the input content - do not convert it. AUTO:Convert all
   * content that is SD to rec 601, and convert all content that is HD to rec 709.
   */
  colorSpace?: ColorSpace;
  /** Sets the pixel aspect ratio for the encode. */
  displayAspectRatio?: DisplayAspectRatio;
  filterSettings?: Mpeg2FilterSettings;
  /**
   * Complete this field only when afdSignaling is set to FIXED. Enter the AFD value (4 bits) to
   * write on all frames of the video encode.
   */
  fixedAfd?: FixedAfdMpeg2Settings;
  /**
   * description": "The framerate denominator. For example, 1001. The framerate is the numerator
   * divided by the denominator. For example, 24000 / 1001 = 23.976 FPS.
   */
  framerateDenominator: number;
  /**
   * The framerate numerator. For example, 24000. The framerate is the numerator divided by the
   * denominator. For example, 24000 / 1001 = 23.976 FPS.
   */
  framerateNumerator: number;
  /** MPEG2: default is open GOP. */
  gopClosedCadence?: number;
  /**
   * Relates to the GOP structure. The number of B-frames between reference frames. If you do not
   * know what a B-frame is, use the default.
   */
  gopNumBFrames?: number;
  /**
   * Relates to the GOP structure. The GOP size (keyframe interval) in the units specified in
   * gopSizeUnits. If you do not know what GOP is, use the default. If gopSizeUnits is frames, then
   * the gopSize must be an integer and must be greater than or equal to 1. If gopSizeUnits is
   * seconds, the gopSize must be greater than 0, but does not need to be an integer.
   */
  gopSize?: number;
  /**
   * Relates to the GOP structure. Specifies whether the gopSize is specified in frames or seconds.
   * If you do not plan to change the default gopSize, leave the default. If you specify SECONDS,
   * MediaLive will internally convert the gop size to a frame count.
   */
  gopSizeUnits?: GopSizeUnitsMpeg2Settings;
  /** Set the scan type of the output to PROGRESSIVE or INTERLACED (top field first). */
  scanType?: ScanTypeMpeg2Settings;
  /**
   * Relates to the GOP structure. If you do not know what GOP is, use the default. FIXED: Set the
   * number of B-frames in each sub-GOP to the value in gopNumBFrames. DYNAMIC: Let MediaLive
   * optimize the number of B-frames in each sub-GOP, to improve visual quality.
   */
  subgopLength?: SubgopLengthMpeg2Settings;
  /**
   * Determines how MediaLive inserts timecodes in the output video. For detailed information about
   * setting up the input and the output for a timecode, see the section on \"MediaLive Features -
   * Timecode configuration\" in the MediaLive User Guide. DISABLED: do not include timecodes.
   * GOP_TIMECODE: Include timecode metadata in the GOP header.
   */
  timecodeInsertion?: TimecodeInsertionMpeg2Settings;
  timecodeBurninSettings?: TimecodeBurninSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mpeg2SettingsSchema: Schema<Mpeg2Settings> = s.object<Mpeg2Settings>(
  {
    adaptiveQuantization: s.optional(s.lazy(() => adaptiveQuantizationMpeg2SettingsSchema)),
    afdSignaling: s.optional(s.lazy(() => afdSignalingMpeg2SettingsSchema)),
    colorMetadata: s.optional(s.lazy(() => colorMetadataMpeg2SettingsSchema)),
    colorSpace: s.optional(s.lazy(() => colorSpaceSchema)),
    displayAspectRatio: s.optional(s.lazy(() => displayAspectRatioSchema)),
    filterSettings: s.optional(s.lazy(() => mpeg2FilterSettingsSchema)),
    fixedAfd: s.optional(s.lazy(() => fixedAfdMpeg2SettingsSchema)),
    framerateDenominator: s.int(),
    framerateNumerator: s.int(),
    gopClosedCadence: s.optional(s.int()),
    gopNumBFrames: s.optional(s.int()),
    gopSize: s.optional(s.float64()),
    gopSizeUnits: s.optional(s.lazy(() => gopSizeUnitsMpeg2SettingsSchema)),
    scanType: s.optional(s.lazy(() => scanTypeMpeg2SettingsSchema)),
    subgopLength: s.optional(s.lazy(() => subgopLengthMpeg2SettingsSchema)),
    timecodeInsertion: s.optional(s.lazy(() => timecodeInsertionMpeg2SettingsSchema)),
    timecodeBurninSettings: s.optional(s.lazy(() => timecodeBurninSettingsSchema)),
    _keysMap: {
      adaptiveQuantization: "AdaptiveQuantization",
      afdSignaling: "AfdSignaling",
      colorMetadata: "ColorMetadata",
      colorSpace: "ColorSpace",
      displayAspectRatio: "DisplayAspectRatio",
      filterSettings: "FilterSettings",
      fixedAfd: "FixedAfd",
      framerateDenominator: "FramerateDenominator",
      framerateNumerator: "FramerateNumerator",
      gopClosedCadence: "GopClosedCadence",
      gopNumBFrames: "GopNumBFrames",
      gopSize: "GopSize",
      gopSizeUnits: "GopSizeUnits",
      scanType: "ScanType",
      subgopLength: "SubgopLength",
      timecodeInsertion: "TimecodeInsertion",
      timecodeBurninSettings: "TimecodeBurninSettings",
    },
  },
  { additionalProperties: s.json() },
);
