import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioDescriptionSchema, type AudioDescription } from "./audio-description.js";
import { availBlankingSchema, type AvailBlanking } from "./avail-blanking.js";
import { availConfigurationSchema, type AvailConfiguration } from "./avail-configuration.js";
import { blackoutSlateSchema, type BlackoutSlate } from "./blackout-slate.js";
import { captionDescriptionSchema, type CaptionDescription } from "./caption-description.js";
import { colorCorrectionSettingsSchema, type ColorCorrectionSettings } from "./color-correction-settings.js";
import { featureActivationsSchema, type FeatureActivations } from "./feature-activations.js";
import { globalConfigurationSchema, type GlobalConfiguration } from "./global-configuration.js";
import {
  motionGraphicsConfigurationSchema,
  type MotionGraphicsConfiguration,
} from "./motion-graphics-configuration.js";
import { nielsenConfigurationSchema, type NielsenConfiguration } from "./nielsen-configuration.js";
import { outputGroupSchema, type OutputGroup } from "./output-group.js";
import { thumbnailConfigurationSchema, type ThumbnailConfiguration } from "./thumbnail-configuration.js";
import { timecodeConfigSchema, type TimecodeConfig } from "./timecode-config.js";
import { videoDescriptionSchema, type VideoDescription } from "./video-description.js";

export type EncoderSettings = {
  audioDescriptions: AudioDescription[];
  availBlanking?: AvailBlanking;
  availConfiguration?: AvailConfiguration;
  blackoutSlate?: BlackoutSlate;
  /** Settings for caption decriptions */
  captionDescriptions?: CaptionDescription[];
  featureActivations?: FeatureActivations;
  globalConfiguration?: GlobalConfiguration;
  motionGraphicsConfiguration?: MotionGraphicsConfiguration;
  nielsenConfiguration?: NielsenConfiguration;
  outputGroups: OutputGroup[];
  timecodeConfig: TimecodeConfig;
  videoDescriptions: VideoDescription[];
  thumbnailConfiguration?: ThumbnailConfiguration;
  colorCorrectionSettings?: ColorCorrectionSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encoderSettingsSchema: Schema<EncoderSettings> = s.object<EncoderSettings>(
  {
    audioDescriptions: s.array(s.lazy(() => audioDescriptionSchema)),
    availBlanking: s.optional(s.lazy(() => availBlankingSchema)),
    availConfiguration: s.optional(s.lazy(() => availConfigurationSchema)),
    blackoutSlate: s.optional(s.lazy(() => blackoutSlateSchema)),
    captionDescriptions: s.optional(s.array(s.lazy(() => captionDescriptionSchema))),
    featureActivations: s.optional(s.lazy(() => featureActivationsSchema)),
    globalConfiguration: s.optional(s.lazy(() => globalConfigurationSchema)),
    motionGraphicsConfiguration: s.optional(s.lazy(() => motionGraphicsConfigurationSchema)),
    nielsenConfiguration: s.optional(s.lazy(() => nielsenConfigurationSchema)),
    outputGroups: s.array(s.lazy(() => outputGroupSchema)),
    timecodeConfig: timecodeConfigSchema,
    videoDescriptions: s.array(s.lazy(() => videoDescriptionSchema)),
    thumbnailConfiguration: s.optional(s.lazy(() => thumbnailConfigurationSchema)),
    colorCorrectionSettings: s.optional(s.lazy(() => colorCorrectionSettingsSchema)),
    _keysMap: {
      audioDescriptions: "AudioDescriptions",
      availBlanking: "AvailBlanking",
      availConfiguration: "AvailConfiguration",
      blackoutSlate: "BlackoutSlate",
      captionDescriptions: "CaptionDescriptions",
      featureActivations: "FeatureActivations",
      globalConfiguration: "GlobalConfiguration",
      motionGraphicsConfiguration: "MotionGraphicsConfiguration",
      nielsenConfiguration: "NielsenConfiguration",
      outputGroups: "OutputGroups",
      timecodeConfig: "TimecodeConfig",
      videoDescriptions: "VideoDescriptions",
      thumbnailConfiguration: "ThumbnailConfiguration",
      colorCorrectionSettings: "ColorCorrectionSettings",
    },
  },
  { additionalProperties: s.json() },
);
