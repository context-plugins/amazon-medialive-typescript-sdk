import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  multiplexProgramServiceDescriptorSchema,
  type MultiplexProgramServiceDescriptor,
} from "./multiplex-program-service-descriptor.js";
import { multiplexVideoSettingsSchema, type MultiplexVideoSettings } from "./multiplex-video-settings.js";
import {
  preferredChannelPipelineSchema,
  type PreferredChannelPipeline,
} from "./preferred-channel-pipeline.js";

export type MultiplexProgramSettings = {
  /** Indicates which pipeline is preferred by the multiplex for program ingest. */
  preferredChannelPipeline?: PreferredChannelPipeline;
  /** Unique program number. */
  programNumber: number;
  serviceDescriptor?: MultiplexProgramServiceDescriptor;
  videoSettings?: MultiplexVideoSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiplexProgramSettingsSchema: Schema<MultiplexProgramSettings> =
  s.object<MultiplexProgramSettings>(
    {
      preferredChannelPipeline: s.optional(s.lazy(() => preferredChannelPipelineSchema)),
      programNumber: s.int(),
      serviceDescriptor: s.optional(s.lazy(() => multiplexProgramServiceDescriptorSchema)),
      videoSettings: s.optional(s.lazy(() => multiplexVideoSettingsSchema)),
      _keysMap: {
        preferredChannelPipeline: "PreferredChannelPipeline",
        programNumber: "ProgramNumber",
        serviceDescriptor: "ServiceDescriptor",
        videoSettings: "VideoSettings",
      },
    },
    { additionalProperties: s.json() },
  );
