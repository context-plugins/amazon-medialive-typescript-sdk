import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scte35DescriptorSchema, type Scte35Descriptor } from "./scte35-descriptor.js";

export type Scte35TimeSignalScheduleActionSettings = {
  /** The list of SCTE-35 descriptors accompanying the SCTE-35 time_signal. */
  scte35Descriptors: Scte35Descriptor[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scte35TimeSignalScheduleActionSettingsSchema: Schema<Scte35TimeSignalScheduleActionSettings> =
  s.object<Scte35TimeSignalScheduleActionSettings>(
    {
      scte35Descriptors: s.array(s.lazy(() => scte35DescriptorSchema)),
      _keysMap: {
        scte35Descriptors: "Scte35Descriptors",
      },
    },
    { additionalProperties: s.json() },
  );
