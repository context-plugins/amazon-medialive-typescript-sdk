import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codecSchema, type Codec } from "./codec.js";
import { maximumBitrateSchema, type MaximumBitrate } from "./maximum-bitrate.js";
import {
  resolutionInputSpecificationSchema,
  type ResolutionInputSpecification,
} from "./resolution-input-specification.js";

export type InputSpecification = {
  /** Input codec */
  codec?: Codec;
  /** Maximum input bitrate, categorized coarsely */
  maximumBitrate?: MaximumBitrate;
  /** Input resolution, categorized coarsely */
  resolution?: ResolutionInputSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputSpecificationSchema: Schema<InputSpecification> = s.object<InputSpecification>(
  {
    codec: s.optional(s.lazy(() => codecSchema)),
    maximumBitrate: s.optional(s.lazy(() => maximumBitrateSchema)),
    resolution: s.optional(s.lazy(() => resolutionInputSpecificationSchema)),
    _keysMap: {
      codec: "Codec",
      maximumBitrate: "MaximumBitrate",
      resolution: "Resolution",
    },
  },
  { additionalProperties: s.json() },
);
