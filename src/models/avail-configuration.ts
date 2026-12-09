import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availSettingsSchema, type AvailSettings } from "./avail-settings.js";
import { scte35SegmentationScopeSchema, type Scte35SegmentationScope } from "./scte35-segmentation-scope.js";

export type AvailConfiguration = {
  availSettings?: AvailSettings;
  /**
   * Configures whether SCTE 35 passthrough triggers segment breaks in all output groups that use
   * segmented outputs. Insertion of a SCTE 35 message typically results in a segment break, in
   * addition to the regular cadence of breaks. The segment breaks appear in video outputs, audio
   * outputs, and captions outputs (if any). ALL_OUTPUT_GROUPS: Default. Insert the segment break in
   * in all output groups that have segmented outputs. This is the legacy behavior.
   * SCTE35_ENABLED_OUTPUT_GROUPS: Insert the segment break only in output groups that have SCTE 35
   * passthrough enabled. This is the recommended value, b
   */
  scte35SegmentationScope?: Scte35SegmentationScope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availConfigurationSchema: Schema<AvailConfiguration> = s.object<AvailConfiguration>(
  {
    availSettings: s.optional(s.lazy(() => availSettingsSchema)),
    scte35SegmentationScope: s.optional(s.lazy(() => scte35SegmentationScopeSchema)),
    _keysMap: {
      availSettings: "AvailSettings",
      scte35SegmentationScope: "Scte35SegmentationScope",
    },
  },
  { additionalProperties: s.json() },
);
