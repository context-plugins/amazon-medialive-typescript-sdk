import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attenuationControlEac3SettingsSchema,
  type AttenuationControlEac3Settings,
} from "./attenuation-control-eac3-settings.js";
import {
  bitstreamModeEac3SettingsSchema,
  type BitstreamModeEac3Settings,
} from "./bitstream-mode-eac3-settings.js";
import { codingModeEac3SettingsSchema, type CodingModeEac3Settings } from "./coding-mode-eac3-settings.js";
import { dcFilterSchema, type DcFilter } from "./dc-filter.js";
import { drcLineSchema, type DrcLine } from "./drc-line.js";
import { drcRfSchema, type DrcRf } from "./drc-rf.js";
import { lfeControlSchema, type LfeControl } from "./lfe-control.js";
import { lfeFilterEac3SettingsSchema, type LfeFilterEac3Settings } from "./lfe-filter-eac3-settings.js";
import {
  metadataControlEac3SettingsSchema,
  type MetadataControlEac3Settings,
} from "./metadata-control-eac3-settings.js";
import { passthroughControlSchema, type PassthroughControl } from "./passthrough-control.js";
import { phaseControlSchema, type PhaseControl } from "./phase-control.js";
import { stereoDownmixSchema, type StereoDownmix } from "./stereo-downmix.js";
import { surroundExModeSchema, type SurroundExMode } from "./surround-ex-mode.js";
import { surroundModeSchema, type SurroundMode } from "./surround-mode.js";

export type Eac3Settings = {
  /**
   * When set to attenuate3Db, applies a 3 dB attenuation to the surround channels. Only used for
   * 3/2 coding mode.
   */
  attenuationControl?: AttenuationControlEac3Settings;
  /** Average bitrate in bits/second. Valid bitrates depend on the coding mode. */
  bitrate?: number;
  /**
   * Specifies the bitstream mode (bsmod) for the emitted E-AC-3 stream. See ATSC A/52-2012 (Annex
   * E) for background on these values.
   */
  bitstreamMode?: BitstreamModeEac3Settings;
  /** Dolby Digital Plus coding mode. Determines number of channels. */
  codingMode?: CodingModeEac3Settings;
  /** When set to enabled, activates a DC highpass filter for all input channels. */
  dcFilter?: DcFilter;
  /**
   * Sets the dialnorm for the output. If blank and input audio is Dolby Digital Plus, dialnorm will
   * be passed through.
   */
  dialnorm?: number;
  /** Sets the Dolby dynamic range compression profile. */
  drcLine?: DrcLine;
  /**
   * Sets the profile for heavy Dolby dynamic range compression, ensures that the instantaneous
   * signal peaks do not exceed specified levels.
   */
  drcRf?: DrcRf;
  /** When encoding 3/2 audio, setting to lfe enables the LFE channel */
  lfeControl?: LfeControl;
  /**
   * When set to enabled, applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only
   * valid with codingMode32 coding mode.
   */
  lfeFilter?: LfeFilterEac3Settings;
  /** Left only/Right only center mix level. Only used for 3/2 coding mode. */
  loRoCenterMixLevel?: number;
  /** Left only/Right only surround mix level. Only used for 3/2 coding mode. */
  loRoSurroundMixLevel?: number;
  /** Left total/Right total center mix level. Only used for 3/2 coding mode. */
  ltRtCenterMixLevel?: number;
  /** Left total/Right total surround mix level. Only used for 3/2 coding mode. */
  ltRtSurroundMixLevel?: number;
  /**
   * When set to followInput, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder
   * that supplied this audio data. If audio was not supplied from one of these streams, then the
   * static metadata settings will be used.
   */
  metadataControl?: MetadataControlEac3Settings;
  /**
   * When set to whenPossible, input DD+ audio will be passed through if it is present on the input.
   * This detection is dynamic over the life of the transcode. Inputs that alternate between DD+ and
   * non-DD+ content will have a consistent DD+ output as the system alternates between passthrough
   * and encoding.
   */
  passthroughControl?: PassthroughControl;
  /**
   * When set to shift90Degrees, applies a 90-degree phase shift to the surround channels. Only used
   * for 3/2 coding mode.
   */
  phaseControl?: PhaseControl;
  /** Stereo downmix preference. Only used for 3/2 coding mode. */
  stereoDownmix?: StereoDownmix;
  /**
   * When encoding 3/2 audio, sets whether an extra center back surround channel is matrix encoded
   * into the left and right surround channels.
   */
  surroundExMode?: SurroundExMode;
  /**
   * When encoding 2/0 audio, sets whether Dolby Surround is matrix encoded into the two channels.
   */
  surroundMode?: SurroundMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eac3SettingsSchema: Schema<Eac3Settings> = s.object<Eac3Settings>(
  {
    attenuationControl: s.optional(s.lazy(() => attenuationControlEac3SettingsSchema)),
    bitrate: s.optional(s.float64()),
    bitstreamMode: s.optional(s.lazy(() => bitstreamModeEac3SettingsSchema)),
    codingMode: s.optional(s.lazy(() => codingModeEac3SettingsSchema)),
    dcFilter: s.optional(s.lazy(() => dcFilterSchema)),
    dialnorm: s.optional(s.int()),
    drcLine: s.optional(s.lazy(() => drcLineSchema)),
    drcRf: s.optional(s.lazy(() => drcRfSchema)),
    lfeControl: s.optional(s.lazy(() => lfeControlSchema)),
    lfeFilter: s.optional(s.lazy(() => lfeFilterEac3SettingsSchema)),
    loRoCenterMixLevel: s.optional(s.float64()),
    loRoSurroundMixLevel: s.optional(s.float64()),
    ltRtCenterMixLevel: s.optional(s.float64()),
    ltRtSurroundMixLevel: s.optional(s.float64()),
    metadataControl: s.optional(s.lazy(() => metadataControlEac3SettingsSchema)),
    passthroughControl: s.optional(s.lazy(() => passthroughControlSchema)),
    phaseControl: s.optional(s.lazy(() => phaseControlSchema)),
    stereoDownmix: s.optional(s.lazy(() => stereoDownmixSchema)),
    surroundExMode: s.optional(s.lazy(() => surroundExModeSchema)),
    surroundMode: s.optional(s.lazy(() => surroundModeSchema)),
    _keysMap: {
      attenuationControl: "AttenuationControl",
      bitrate: "Bitrate",
      bitstreamMode: "BitstreamMode",
      codingMode: "CodingMode",
      dcFilter: "DcFilter",
      dialnorm: "Dialnorm",
      drcLine: "DrcLine",
      drcRf: "DrcRf",
      lfeControl: "LfeControl",
      lfeFilter: "LfeFilter",
      loRoCenterMixLevel: "LoRoCenterMixLevel",
      loRoSurroundMixLevel: "LoRoSurroundMixLevel",
      ltRtCenterMixLevel: "LtRtCenterMixLevel",
      ltRtSurroundMixLevel: "LtRtSurroundMixLevel",
      metadataControl: "MetadataControl",
      passthroughControl: "PassthroughControl",
      phaseControl: "PhaseControl",
      stereoDownmix: "StereoDownmix",
      surroundExMode: "SurroundExMode",
      surroundMode: "SurroundMode",
    },
  },
  { additionalProperties: s.json() },
);
