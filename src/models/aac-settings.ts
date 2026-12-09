import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codingModeSchema, type CodingMode } from "./coding-mode.js";
import { inputTypeSchema, type InputType } from "./input-type.js";
import { profileSchema, type Profile } from "./profile.js";
import { rateControlModeSchema, type RateControlMode } from "./rate-control-mode.js";
import { rawFormatSchema, type RawFormat } from "./raw-format.js";
import { specSchema, type Spec } from "./spec.js";
import { vbrQualitySchema, type VbrQuality } from "./vbr-quality.js";

export type AacSettings = {
  /** Average bitrate in bits/second. Valid values depend on rate control mode and profile. */
  bitrate?: number;
  /**
   * Mono, Stereo, or 5.1 channel layout. Valid values depend on rate control mode and profile. The
   * adReceiverMix setting receives a stereo description plus control track and emits a mono AAC
   * encode of the description track, with control data emitted in the PES header as per ETSI TS 101
   * 154 Annex E.
   */
  codingMode?: CodingMode;
  /**
   * Set to "broadcasterMixedAd" when input contains pre-mixed main audio + AD (narration) as a
   * stereo pair. The Audio Type field (audioType) will be set to 3, which signals to downstream
   * systems that this stream contains "broadcaster mixed AD". Note that the input received by the
   * encoder must contain pre-mixed audio; the encoder does not perform the mixing. The values in
   * audioTypeControl and audioType (in AudioDescription) are ignored when set to
   * broadcasterMixedAd. Leave set to "normal" when input does not contain pre-mixed audio + AD.
   */
  inputType?: InputType;
  /** AAC Profile. */
  profile?: Profile;
  /** Rate Control Mode. */
  rateControlMode?: RateControlMode;
  /** Sets LATM / LOAS AAC output for raw containers. */
  rawFormat?: RawFormat;
  /** Sample rate in Hz. Valid values depend on rate control mode and profile. */
  sampleRate?: number;
  /**
   * Use MPEG-2 AAC audio instead of MPEG-4 AAC audio for raw or MPEG-2 Transport Stream containers.
   */
  spec?: Spec;
  /** VBR Quality Level - Only used if rateControlMode is VBR. */
  vbrQuality?: VbrQuality;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aacSettingsSchema: Schema<AacSettings> = s.object<AacSettings>(
  {
    bitrate: s.optional(s.float64()),
    codingMode: s.optional(s.lazy(() => codingModeSchema)),
    inputType: s.optional(s.lazy(() => inputTypeSchema)),
    profile: s.optional(s.lazy(() => profileSchema)),
    rateControlMode: s.optional(s.lazy(() => rateControlModeSchema)),
    rawFormat: s.optional(s.lazy(() => rawFormatSchema)),
    sampleRate: s.optional(s.float64()),
    spec: s.optional(s.lazy(() => specSchema)),
    vbrQuality: s.optional(s.lazy(() => vbrQualitySchema)),
    _keysMap: {
      bitrate: "Bitrate",
      codingMode: "CodingMode",
      inputType: "InputType",
      profile: "Profile",
      rateControlMode: "RateControlMode",
      rawFormat: "RawFormat",
      sampleRate: "SampleRate",
      spec: "Spec",
      vbrQuality: "VbrQuality",
    },
  },
  { additionalProperties: s.json() },
);
