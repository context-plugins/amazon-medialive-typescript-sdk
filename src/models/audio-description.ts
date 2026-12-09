import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioCodecSettingsSchema, type AudioCodecSettings } from "./audio-codec-settings.js";
import { audioDashRoleSchema, type AudioDashRole } from "./audio-dash-role.js";
import {
  audioNormalizationSettingsSchema,
  type AudioNormalizationSettings,
} from "./audio-normalization-settings.js";
import { audioTypeControlSchema, type AudioTypeControl } from "./audio-type-control.js";
import { audioTypeSchema, type AudioType } from "./audio-type.js";
import { audioWatermarkSettingsSchema, type AudioWatermarkSettings } from "./audio-watermark-settings.js";
import { dvbDashAccessibilitySchema, type DvbDashAccessibility } from "./dvb-dash-accessibility.js";
import { languageCodeControlSchema, type LanguageCodeControl } from "./language-code-control.js";
import { remixSettingsSchema, type RemixSettings } from "./remix-settings.js";

export type AudioDescription = {
  audioNormalizationSettings?: AudioNormalizationSettings;
  /** The name of the AudioSelector used as the source for this AudioDescription. */
  audioSelectorName: string;
  /**
   * Applies only if audioTypeControl is useConfigured. The values for audioType are defined in
   * ISO-IEC 13818-1.
   */
  audioType?: AudioType;
  /**
   * Determines how audio type is determined. followInput: If the input contains an ISO 639
   * audioType, then that value is passed through to the output. If the input contains no ISO 639
   * audioType, the value in Audio Type is included in the output. useConfigured: The value in Audio
   * Type is included in the output. Note that this field and audioType are both ignored if
   * inputType is broadcasterMixedAd.
   */
  audioTypeControl?: AudioTypeControl;
  audioWatermarkingSettings?: AudioWatermarkSettings;
  codecSettings?: AudioCodecSettings;
  /**
   * RFC 5646 language code representing the language of the audio output track. Only used if
   * languageControlMode is useConfigured, or there is no ISO 639 language code specified in the
   * input.
   */
  languageCode?: string;
  /**
   * Choosing followInput will cause the ISO 639 language code of the output to follow the ISO 639
   * language code of the input. The languageCode will be used when useConfigured is set, or when
   * followInput is selected but there is no ISO 639 language code specified by the input.
   */
  languageCodeControl?: LanguageCodeControl;
  /**
   * The name of this AudioDescription. Outputs will use this name to uniquely identify this
   * AudioDescription. Description names should be unique within this Live Event.
   */
  name: string;
  remixSettings?: RemixSettings;
  /**
   * Used for MS Smooth and Apple HLS outputs. Indicates the name displayed by the player (eg.
   * English, or Director Commentary).
   */
  streamName?: string;
  /**
   * Identifies the DASH roles to assign to this audio output. Applies only when the audio output is
   * configured for DVB DASH accessibility signaling.
   */
  audioDashRoles?: AudioDashRole[];
  /**
   * Identifies DVB DASH accessibility signaling in this audio output. Used in Microsoft Smooth
   * Streaming outputs to signal accessibility information to packagers.
   */
  dvbDashAccessibility?: DvbDashAccessibility;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioDescriptionSchema: Schema<AudioDescription> = s.object<AudioDescription>(
  {
    audioNormalizationSettings: s.optional(s.lazy(() => audioNormalizationSettingsSchema)),
    audioSelectorName: s.string(),
    audioType: s.optional(s.lazy(() => audioTypeSchema)),
    audioTypeControl: s.optional(s.lazy(() => audioTypeControlSchema)),
    audioWatermarkingSettings: s.optional(s.lazy(() => audioWatermarkSettingsSchema)),
    codecSettings: s.optional(s.lazy(() => audioCodecSettingsSchema)),
    languageCode: s.optional(s.string()),
    languageCodeControl: s.optional(s.lazy(() => languageCodeControlSchema)),
    name: s.string(),
    remixSettings: s.optional(s.lazy(() => remixSettingsSchema)),
    streamName: s.optional(s.string()),
    audioDashRoles: s.optional(s.array(s.lazy(() => audioDashRoleSchema))),
    dvbDashAccessibility: s.optional(s.lazy(() => dvbDashAccessibilitySchema)),
    _keysMap: {
      audioNormalizationSettings: "AudioNormalizationSettings",
      audioSelectorName: "AudioSelectorName",
      audioType: "AudioType",
      audioTypeControl: "AudioTypeControl",
      audioWatermarkingSettings: "AudioWatermarkingSettings",
      codecSettings: "CodecSettings",
      languageCode: "LanguageCode",
      languageCodeControl: "LanguageCodeControl",
      name: "Name",
      remixSettings: "RemixSettings",
      streamName: "StreamName",
      audioDashRoles: "AudioDashRoles",
      dvbDashAccessibility: "DvbDashAccessibility",
    },
  },
  { additionalProperties: s.json() },
);
