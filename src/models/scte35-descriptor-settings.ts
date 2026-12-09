import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scte35SegmentationDescriptorSchema,
  type Scte35SegmentationDescriptor,
} from "./scte35-segmentation-descriptor.js";

export type Scte35DescriptorSettings = {
  segmentationDescriptorScte35DescriptorSettings: Scte35SegmentationDescriptor;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scte35DescriptorSettingsSchema: Schema<Scte35DescriptorSettings> =
  s.object<Scte35DescriptorSettings>(
    {
      segmentationDescriptorScte35DescriptorSettings: scte35SegmentationDescriptorSchema,
      _keysMap: {
        segmentationDescriptorScte35DescriptorSettings: "SegmentationDescriptorScte35DescriptorSettings",
      },
    },
    { additionalProperties: s.json() },
  );
