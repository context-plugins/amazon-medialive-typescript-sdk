import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  multiplexProgramPacketIdentifiersMapSchema,
  type MultiplexProgramPacketIdentifiersMap,
} from "./multiplex-program-packet-identifiers-map.js";
import {
  multiplexProgramPipelineDetailSchema,
  type MultiplexProgramPipelineDetail,
} from "./multiplex-program-pipeline-detail.js";
import {
  multiplexProgramSettingsSchema,
  type MultiplexProgramSettings,
} from "./multiplex-program-settings.js";

export type DescribeMultiplexProgramResponse = {
  /** The MediaLive channel associated with the program. */
  channelId?: string;
  multiplexProgramSettings?: MultiplexProgramSettings;
  packetIdentifiersMap?: MultiplexProgramPacketIdentifiersMap;
  /**
   * Contains information about the current sources for the specified program in the specified
   * multiplex. Keep in mind that each multiplex pipeline connects to both pipelines in a given
   * source channel (the channel identified by the program). But only one of those channel pipelines
   * is ever active at one time.
   */
  pipelineDetails?: MultiplexProgramPipelineDetail[];
  /** The name of the multiplex program. */
  programName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMultiplexProgramResponseSchema: Schema<DescribeMultiplexProgramResponse> =
  s.object<DescribeMultiplexProgramResponse>(
    {
      channelId: s.optional(s.string()),
      multiplexProgramSettings: s.optional(s.lazy(() => multiplexProgramSettingsSchema)),
      packetIdentifiersMap: s.optional(s.lazy(() => multiplexProgramPacketIdentifiersMapSchema)),
      pipelineDetails: s.optional(s.array(s.lazy(() => multiplexProgramPipelineDetailSchema))),
      programName: s.optional(s.string()),
      _keysMap: {
        channelId: "ChannelId",
        multiplexProgramSettings: "MultiplexProgramSettings",
        packetIdentifiersMap: "PacketIdentifiersMap",
        pipelineDetails: "PipelineDetails",
        programName: "ProgramName",
      },
    },
    { additionalProperties: s.json() },
  );
