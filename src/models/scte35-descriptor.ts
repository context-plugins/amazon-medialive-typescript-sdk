import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scte35DescriptorSettingsSchema,
  type Scte35DescriptorSettings,
} from "./scte35-descriptor-settings.js";

export type Scte35Descriptor = {
  scte35DescriptorSettings: Scte35DescriptorSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scte35DescriptorSchema: Schema<Scte35Descriptor> = s.object<Scte35Descriptor>(
  {
    scte35DescriptorSettings: scte35DescriptorSettingsSchema,
    _keysMap: {
      scte35DescriptorSettings: "Scte35DescriptorSettings",
    },
  },
  { additionalProperties: s.json() },
);
