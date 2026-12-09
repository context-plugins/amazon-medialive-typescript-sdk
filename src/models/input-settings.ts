import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioSelectorSchema, type AudioSelector } from "./audio-selector.js";
import { captionSelectorSchema, type CaptionSelector } from "./caption-selector.js";
import { deblockFilterSchema, type DeblockFilter } from "./deblock-filter.js";
import { denoiseFilterSchema, type DenoiseFilter } from "./denoise-filter.js";
import { inputFilterSchema, type InputFilter } from "./input-filter.js";
import { networkInputSettingsSchema, type NetworkInputSettings } from "./network-input-settings.js";
import { smpte2038DataPreferenceSchema, type Smpte2038DataPreference } from "./smpte2038-data-preference.js";
import { sourceEndBehaviorSchema, type SourceEndBehavior } from "./source-end-behavior.js";
import { videoSelectorSchema, type VideoSelector } from "./video-selector.js";

export type InputSettings = {
  /** Used to select the audio stream to decode for inputs that have multiple available. */
  audioSelectors?: AudioSelector[];
  /** Used to select the caption input to use for inputs that have multiple available. */
  captionSelectors?: CaptionSelector[];
  /** Enable or disable the deblock filter when filtering. */
  deblockFilter?: DeblockFilter;
  /** Enable or disable the denoise filter when filtering. */
  denoiseFilter?: DenoiseFilter;
  /** Adjusts the magnitude of filtering from 1 (minimal) to 5 (strongest). */
  filterStrength?: number;
  /**
   * Turns on the filter for this input. MPEG-2 inputs have the deblocking filter enabled by
   * default. 1) auto - filtering will be applied depending on input type/quality 2) disabled - no
   * filtering will be applied to the input 3) forced - filtering will be applied regardless of
   * input type
   */
  inputFilter?: InputFilter;
  networkInputSettings?: NetworkInputSettings;
  /**
   * PID from which to read SCTE-35 messages. If left undefined, EML will select the first SCTE-35
   * PID found in the input.
   */
  scte35Pid?: number;
  /**
   * Specifies whether to extract applicable ancillary data from a SMPTE-2038 source in this input.
   * Applicable data types are captions, timecode, AFD, and SCTE-104 messages. - PREFER: Extract
   * from SMPTE-2038 if present in this input, otherwise extract from another source (if any). -
   * IGNORE: Never extract any ancillary data from SMPTE-2038.
   */
  smpte2038DataPreference?: Smpte2038DataPreference;
  /** Loop input if it is a file. This allows a file input to be streamed indefinitely. */
  sourceEndBehavior?: SourceEndBehavior;
  videoSelector?: VideoSelector;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputSettingsSchema: Schema<InputSettings> = s.object<InputSettings>(
  {
    audioSelectors: s.optional(s.array(s.lazy(() => audioSelectorSchema))),
    captionSelectors: s.optional(s.array(s.lazy(() => captionSelectorSchema))),
    deblockFilter: s.optional(s.lazy(() => deblockFilterSchema)),
    denoiseFilter: s.optional(s.lazy(() => denoiseFilterSchema)),
    filterStrength: s.optional(s.int()),
    inputFilter: s.optional(s.lazy(() => inputFilterSchema)),
    networkInputSettings: s.optional(s.lazy(() => networkInputSettingsSchema)),
    scte35Pid: s.optional(s.int()),
    smpte2038DataPreference: s.optional(s.lazy(() => smpte2038DataPreferenceSchema)),
    sourceEndBehavior: s.optional(s.lazy(() => sourceEndBehaviorSchema)),
    videoSelector: s.optional(s.lazy(() => videoSelectorSchema)),
    _keysMap: {
      audioSelectors: "AudioSelectors",
      captionSelectors: "CaptionSelectors",
      deblockFilter: "DeblockFilter",
      denoiseFilter: "DenoiseFilter",
      filterStrength: "FilterStrength",
      inputFilter: "InputFilter",
      networkInputSettings: "NetworkInputSettings",
      scte35Pid: "Scte35Pid",
      smpte2038DataPreference: "Smpte2038DataPreference",
      sourceEndBehavior: "SourceEndBehavior",
      videoSelector: "VideoSelector",
    },
  },
  { additionalProperties: s.json() },
);
