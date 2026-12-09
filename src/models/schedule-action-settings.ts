import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  hlsId3SegmentTaggingScheduleActionSettingsSchema,
  type HlsId3SegmentTaggingScheduleActionSettings,
} from "./hls-id3-segment-tagging-schedule-action-settings.js";
import {
  hlsTimedMetadataScheduleActionSettingsSchema,
  type HlsTimedMetadataScheduleActionSettings,
} from "./hls-timed-metadata-schedule-action-settings.js";
import {
  id3SegmentTaggingScheduleActionSettingsSchema,
  type Id3SegmentTaggingScheduleActionSettings,
} from "./id3-segment-tagging-schedule-action-settings.js";
import {
  inputPrepareScheduleActionSettingsSchema,
  type InputPrepareScheduleActionSettings,
} from "./input-prepare-schedule-action-settings.js";
import {
  inputSwitchScheduleActionSettingsSchema,
  type InputSwitchScheduleActionSettings,
} from "./input-switch-schedule-action-settings.js";
import {
  motionGraphicsActivateScheduleActionSettingsSchema,
  type MotionGraphicsActivateScheduleActionSettings,
} from "./motion-graphics-activate-schedule-action-settings.js";
import {
  pauseStateScheduleActionSettingsSchema,
  type PauseStateScheduleActionSettings,
} from "./pause-state-schedule-action-settings.js";
import {
  scte35InputScheduleActionSettingsSchema,
  type Scte35InputScheduleActionSettings,
} from "./scte35-input-schedule-action-settings.js";
import {
  scte35ReturnToNetworkScheduleActionSettingsSchema,
  type Scte35ReturnToNetworkScheduleActionSettings,
} from "./scte35-return-to-network-schedule-action-settings.js";
import {
  scte35SpliceInsertScheduleActionSettingsSchema,
  type Scte35SpliceInsertScheduleActionSettings,
} from "./scte35-splice-insert-schedule-action-settings.js";
import {
  scte35TimeSignalScheduleActionSettingsSchema,
  type Scte35TimeSignalScheduleActionSettings,
} from "./scte35-time-signal-schedule-action-settings.js";
import {
  staticImageActivateScheduleActionSettingsSchema,
  type StaticImageActivateScheduleActionSettings,
} from "./static-image-activate-schedule-action-settings.js";
import {
  staticImageDeactivateScheduleActionSettingsSchema,
  type StaticImageDeactivateScheduleActionSettings,
} from "./static-image-deactivate-schedule-action-settings.js";
import {
  staticImageOutputActivateScheduleActionSettingsSchema,
  type StaticImageOutputActivateScheduleActionSettings,
} from "./static-image-output-activate-schedule-action-settings.js";
import {
  staticImageOutputDeactivateScheduleActionSettingsSchema,
  type StaticImageOutputDeactivateScheduleActionSettings,
} from "./static-image-output-deactivate-schedule-action-settings.js";
import {
  timedMetadataScheduleActionSettingsSchema,
  type TimedMetadataScheduleActionSettings,
} from "./timed-metadata-schedule-action-settings.js";

export type ScheduleActionSettings = {
  hlsId3SegmentTaggingSettings?: HlsId3SegmentTaggingScheduleActionSettings;
  hlsTimedMetadataSettings?: HlsTimedMetadataScheduleActionSettings;
  inputPrepareSettings?: InputPrepareScheduleActionSettings;
  inputSwitchSettings?: InputSwitchScheduleActionSettings;
  motionGraphicsImageActivateSettings?: MotionGraphicsActivateScheduleActionSettings;
  motionGraphicsImageDeactivateSettings?: Record<string, unknown>;
  pauseStateSettings?: PauseStateScheduleActionSettings;
  scte35InputSettings?: Scte35InputScheduleActionSettings;
  scte35ReturnToNetworkSettings?: Scte35ReturnToNetworkScheduleActionSettings;
  scte35SpliceInsertSettings?: Scte35SpliceInsertScheduleActionSettings;
  scte35TimeSignalSettings?: Scte35TimeSignalScheduleActionSettings;
  staticImageActivateSettings?: StaticImageActivateScheduleActionSettings;
  staticImageDeactivateSettings?: StaticImageDeactivateScheduleActionSettings;
  staticImageOutputActivateSettings?: StaticImageOutputActivateScheduleActionSettings;
  staticImageOutputDeactivateSettings?: StaticImageOutputDeactivateScheduleActionSettings;
  id3SegmentTaggingSettings?: Id3SegmentTaggingScheduleActionSettings;
  timedMetadataSettings?: TimedMetadataScheduleActionSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleActionSettingsSchema: Schema<ScheduleActionSettings> = s.object<ScheduleActionSettings>(
  {
    hlsId3SegmentTaggingSettings: s.optional(s.lazy(() => hlsId3SegmentTaggingScheduleActionSettingsSchema)),
    hlsTimedMetadataSettings: s.optional(s.lazy(() => hlsTimedMetadataScheduleActionSettingsSchema)),
    inputPrepareSettings: s.optional(s.lazy(() => inputPrepareScheduleActionSettingsSchema)),
    inputSwitchSettings: s.optional(s.lazy(() => inputSwitchScheduleActionSettingsSchema)),
    motionGraphicsImageActivateSettings: s.optional(
      s.lazy(() => motionGraphicsActivateScheduleActionSettingsSchema),
    ),
    motionGraphicsImageDeactivateSettings: s.optional(s.record(s.string(), s.unknown())),
    pauseStateSettings: s.optional(s.lazy(() => pauseStateScheduleActionSettingsSchema)),
    scte35InputSettings: s.optional(s.lazy(() => scte35InputScheduleActionSettingsSchema)),
    scte35ReturnToNetworkSettings: s.optional(
      s.lazy(() => scte35ReturnToNetworkScheduleActionSettingsSchema),
    ),
    scte35SpliceInsertSettings: s.optional(s.lazy(() => scte35SpliceInsertScheduleActionSettingsSchema)),
    scte35TimeSignalSettings: s.optional(s.lazy(() => scte35TimeSignalScheduleActionSettingsSchema)),
    staticImageActivateSettings: s.optional(s.lazy(() => staticImageActivateScheduleActionSettingsSchema)),
    staticImageDeactivateSettings: s.optional(
      s.lazy(() => staticImageDeactivateScheduleActionSettingsSchema),
    ),
    staticImageOutputActivateSettings: s.optional(
      s.lazy(() => staticImageOutputActivateScheduleActionSettingsSchema),
    ),
    staticImageOutputDeactivateSettings: s.optional(
      s.lazy(() => staticImageOutputDeactivateScheduleActionSettingsSchema),
    ),
    id3SegmentTaggingSettings: s.optional(s.lazy(() => id3SegmentTaggingScheduleActionSettingsSchema)),
    timedMetadataSettings: s.optional(s.lazy(() => timedMetadataScheduleActionSettingsSchema)),
    _keysMap: {
      hlsId3SegmentTaggingSettings: "HlsId3SegmentTaggingSettings",
      hlsTimedMetadataSettings: "HlsTimedMetadataSettings",
      inputPrepareSettings: "InputPrepareSettings",
      inputSwitchSettings: "InputSwitchSettings",
      motionGraphicsImageActivateSettings: "MotionGraphicsImageActivateSettings",
      motionGraphicsImageDeactivateSettings: "MotionGraphicsImageDeactivateSettings",
      pauseStateSettings: "PauseStateSettings",
      scte35InputSettings: "Scte35InputSettings",
      scte35ReturnToNetworkSettings: "Scte35ReturnToNetworkSettings",
      scte35SpliceInsertSettings: "Scte35SpliceInsertSettings",
      scte35TimeSignalSettings: "Scte35TimeSignalSettings",
      staticImageActivateSettings: "StaticImageActivateSettings",
      staticImageDeactivateSettings: "StaticImageDeactivateSettings",
      staticImageOutputActivateSettings: "StaticImageOutputActivateSettings",
      staticImageOutputDeactivateSettings: "StaticImageOutputDeactivateSettings",
      id3SegmentTaggingSettings: "Id3SegmentTaggingSettings",
      timedMetadataSettings: "TimedMetadataSettings",
    },
  },
  { additionalProperties: s.json() },
);
