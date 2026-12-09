import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attenuationControlSchema, type AttenuationControl } from "./attenuation-control.js";
import { bitstreamModeSchema, type BitstreamMode } from "./bitstream-mode.js";
import { codingModeAc3SettingsSchema, type CodingModeAc3Settings } from "./coding-mode-ac3-settings.js";
import { drcProfileSchema, type DrcProfile } from "./drc-profile.js";
import { lfeFilterSchema, type LfeFilter } from "./lfe-filter.js";
import { metadataControlSchema, type MetadataControl } from "./metadata-control.js";

export type Ac3Settings = {
  /** Average bitrate in bits/second. Valid bitrates depend on the coding mode. */
  bitrate?: number;
  /**
   * Specifies the bitstream mode (bsmod) for the emitted AC-3 stream. See ATSC A/52-2012 for
   * background on these values.
   */
  bitstreamMode?: BitstreamMode;
  /** Dolby Digital coding mode. Determines number of channels. */
  codingMode?: CodingModeAc3Settings;
  /**
   * Sets the dialnorm for the output. If excluded and input audio is Dolby Digital, dialnorm will
   * be passed through.
   */
  dialnorm?: number;
  /**
   * If set to filmStandard, adds dynamic range compression signaling to the output bitstream as
   * defined in the Dolby Digital specification.
   */
  drcProfile?: DrcProfile;
  /**
   * When set to enabled, applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only
   * valid in codingMode32Lfe mode.
   */
  lfeFilter?: LfeFilter;
  /**
   * When set to "followInput", encoder metadata will be sourced from the DD, DD+, or DolbyE decoder
   * that supplied this audio data. If audio was not supplied from one of these streams, then the
   * static metadata settings will be used.
   */
  metadataControl?: MetadataControl;
  /**
   * Applies a 3 dB attenuation to the surround channels. Applies only when the coding mode
   * parameter is CODING_MODE_3_2_LFE.
   */
  attenuationControl?: AttenuationControl;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ac3SettingsSchema: Schema<Ac3Settings> = s.object<Ac3Settings>(
  {
    bitrate: s.optional(s.float64()),
    bitstreamMode: s.optional(s.lazy(() => bitstreamModeSchema)),
    codingMode: s.optional(s.lazy(() => codingModeAc3SettingsSchema)),
    dialnorm: s.optional(s.int()),
    drcProfile: s.optional(s.lazy(() => drcProfileSchema)),
    lfeFilter: s.optional(s.lazy(() => lfeFilterSchema)),
    metadataControl: s.optional(s.lazy(() => metadataControlSchema)),
    attenuationControl: s.optional(s.lazy(() => attenuationControlSchema)),
    _keysMap: {
      bitrate: "Bitrate",
      bitstreamMode: "BitstreamMode",
      codingMode: "CodingMode",
      dialnorm: "Dialnorm",
      drcProfile: "DrcProfile",
      lfeFilter: "LfeFilter",
      metadataControl: "MetadataControl",
      attenuationControl: "AttenuationControl",
    },
  },
  { additionalProperties: s.json() },
);
