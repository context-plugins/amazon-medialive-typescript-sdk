import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inputPrepareScheduleActionsSchema,
  type InputPrepareScheduleActions,
} from "./input-prepare-schedule-actions.js";
import {
  outputStaticImageOverlayScheduleActionsSchema,
  type OutputStaticImageOverlayScheduleActions,
} from "./output-static-image-overlay-schedule-actions.js";

export type FeatureActivations = {
  /**
   * Enables the Input Prepare feature. You can create Input Prepare actions in the schedule only if
   * this feature is enabled. If you disable the feature on an existing schedule, make sure that you
   * first delete all input prepare actions from the schedule.
   */
  inputPrepareScheduleActions?: InputPrepareScheduleActions;
  /**
   * Enables the output static image overlay feature. Enabling this feature allows you to send
   * channel schedule updates to display/clear/modify image overlays on an output-by-output bases.
   */
  outputStaticImageOverlayScheduleActions?: OutputStaticImageOverlayScheduleActions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const featureActivationsSchema: Schema<FeatureActivations> = s.object<FeatureActivations>(
  {
    inputPrepareScheduleActions: s.optional(s.lazy(() => inputPrepareScheduleActionsSchema)),
    outputStaticImageOverlayScheduleActions: s.optional(
      s.lazy(() => outputStaticImageOverlayScheduleActionsSchema),
    ),
    _keysMap: {
      inputPrepareScheduleActions: "InputPrepareScheduleActions",
      outputStaticImageOverlayScheduleActions: "OutputStaticImageOverlayScheduleActions",
    },
  },
  { additionalProperties: s.json() },
);
