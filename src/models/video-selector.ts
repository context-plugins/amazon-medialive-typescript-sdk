import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { colorSpaceUsageSchema, type ColorSpaceUsage } from "./color-space-usage.js";
import { colorSpaceVideoSelectorSchema, type ColorSpaceVideoSelector } from "./color-space-video-selector.js";
import {
  videoSelectorColorSpaceSettingsSchema,
  type VideoSelectorColorSpaceSettings,
} from "./video-selector-color-space-settings.js";
import { videoSelectorSettingsSchema, type VideoSelectorSettings } from "./video-selector-settings.js";

export type VideoSelector = {
  /**
   * Controls how MediaLive will use the color space metadata from the source. Typically, choose
   * FOLLOW, which means to use the color space metadata without changing it. Or choose another
   * value (a standard). In this case, the handling is controlled by the colorspaceUsage property.
   */
  colorSpace?: ColorSpaceVideoSelector;
  colorSpaceSettings?: VideoSelectorColorSpaceSettings;
  /**
   * Applies only if colorSpace is a value other than follow. This field controls how the value in
   * the colorSpace field will be used. fallback means that when the input does include color space
   * data, that data will be used, but when the input has no color space data, the value in
   * colorSpace will be used. Choose fallback if your input is sometimes missing color space data,
   * but when it does have color space data, that data is correct. force means to always use the
   * value in colorSpace. Choose force if your input usually has no color space data or might have
   * unreliable color space data.
   */
  colorSpaceUsage?: ColorSpaceUsage;
  selectorSettings?: VideoSelectorSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoSelectorSchema: Schema<VideoSelector> = s.object<VideoSelector>(
  {
    colorSpace: s.optional(s.lazy(() => colorSpaceVideoSelectorSchema)),
    colorSpaceSettings: s.optional(s.lazy(() => videoSelectorColorSpaceSettingsSchema)),
    colorSpaceUsage: s.optional(s.lazy(() => colorSpaceUsageSchema)),
    selectorSettings: s.optional(s.lazy(() => videoSelectorSettingsSchema)),
    _keysMap: {
      colorSpace: "ColorSpace",
      colorSpaceSettings: "ColorSpaceSettings",
      colorSpaceUsage: "ColorSpaceUsage",
      selectorSettings: "SelectorSettings",
    },
  },
  { additionalProperties: s.json() },
);
