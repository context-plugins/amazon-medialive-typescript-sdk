import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputEndActionSchema, type InputEndAction } from "./input-end-action.js";
import { inputLossBehaviorSchema, type InputLossBehavior } from "./input-loss-behavior.js";
import { outputLockingModeSchema, type OutputLockingMode } from "./output-locking-mode.js";
import { outputLockingSettingsSchema, type OutputLockingSettings } from "./output-locking-settings.js";
import { outputTimingSourceSchema, type OutputTimingSource } from "./output-timing-source.js";
import {
  supportLowFramerateInputsSchema,
  type SupportLowFramerateInputs,
} from "./support-low-framerate-inputs.js";

export type GlobalConfiguration = {
  /** Value to set the initial audio gain for the Live Event. */
  initialAudioGain?: number;
  /**
   * Indicates the action to take when the current input completes (e.g. end-of-file). When
   * switchAndLoopInputs is configured the encoder will restart at the beginning of the first input.
   * When "none" is configured the encoder will transcode either black, a solid color, or a user
   * specified slate images per the "Input Loss Behavior" configuration until the next input switch
   * occurs (which is controlled through the Channel Schedule API).
   */
  inputEndAction?: InputEndAction;
  inputLossBehavior?: InputLossBehavior;
  /**
   * Indicates how MediaLive pipelines are synchronized. PIPELINE_LOCKING - MediaLive will attempt
   * to synchronize the output of each pipeline to the other. EPOCH_LOCKING - MediaLive will attempt
   * to synchronize the output of each pipeline to the Unix epoch. DISABLED - MediaLive will not
   * attempt to synchronize the output of pipelines. We advise against disabling output locking
   * because it has negative side effects in most workflows. For more information, see the section
   * about output locking (pipeline locking) in the Medialive user guide.
   */
  outputLockingMode?: OutputLockingMode;
  /**
   * Indicates whether the rate of frames emitted by the Live encoder should be paced by its system
   * clock (which optionally may be locked to another source via NTP) or should be locked to the
   * clock of the source that is providing the input stream.
   */
  outputTimingSource?: OutputTimingSource;
  /**
   * Adjusts video input buffer for streams with very low video framerates. This is commonly set to
   * enabled for music channels with less than one video frame per second.
   */
  supportLowFramerateInputs?: SupportLowFramerateInputs;
  outputLockingSettings?: OutputLockingSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalConfigurationSchema: Schema<GlobalConfiguration> = s.object<GlobalConfiguration>(
  {
    initialAudioGain: s.optional(s.int()),
    inputEndAction: s.optional(s.lazy(() => inputEndActionSchema)),
    inputLossBehavior: s.optional(s.lazy(() => inputLossBehaviorSchema)),
    outputLockingMode: s.optional(s.lazy(() => outputLockingModeSchema)),
    outputTimingSource: s.optional(s.lazy(() => outputTimingSourceSchema)),
    supportLowFramerateInputs: s.optional(s.lazy(() => supportLowFramerateInputsSchema)),
    outputLockingSettings: s.optional(s.lazy(() => outputLockingSettingsSchema)),
    _keysMap: {
      initialAudioGain: "InitialAudioGain",
      inputEndAction: "InputEndAction",
      inputLossBehavior: "InputLossBehavior",
      outputLockingMode: "OutputLockingMode",
      outputTimingSource: "OutputTimingSource",
      supportLowFramerateInputs: "SupportLowFramerateInputs",
      outputLockingSettings: "OutputLockingSettings",
    },
  },
  { additionalProperties: s.json() },
);
