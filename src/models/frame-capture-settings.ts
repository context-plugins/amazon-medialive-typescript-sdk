import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { captureIntervalUnitsSchema, type CaptureIntervalUnits } from "./capture-interval-units.js";
import { timecodeBurninSettingsSchema, type TimecodeBurninSettings } from "./timecode-burnin-settings.js";

export type FrameCaptureSettings = {
  /**
   * The frequency at which to capture frames for inclusion in the output. May be specified in
   * either seconds or milliseconds, as specified by captureIntervalUnits.
   */
  captureInterval?: number;
  /** Unit for the frame capture interval. */
  captureIntervalUnits?: CaptureIntervalUnits;
  timecodeBurninSettings?: TimecodeBurninSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const frameCaptureSettingsSchema: Schema<FrameCaptureSettings> = s.object<FrameCaptureSettings>(
  {
    captureInterval: s.optional(s.int()),
    captureIntervalUnits: s.optional(s.lazy(() => captureIntervalUnitsSchema)),
    timecodeBurninSettings: s.optional(s.lazy(() => timecodeBurninSettingsSchema)),
    _keysMap: {
      captureInterval: "CaptureInterval",
      captureIntervalUnits: "CaptureIntervalUnits",
      timecodeBurninSettings: "TimecodeBurninSettings",
    },
  },
  { additionalProperties: s.json() },
);
