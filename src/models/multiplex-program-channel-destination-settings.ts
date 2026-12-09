import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MultiplexProgramChannelDestinationSettings = {
  /**
   * The ID of the Multiplex that the encoder is providing output to. You do not need to specify the
   * individual inputs to the Multiplex; MediaLive will handle the connection of the two MediaLive
   * pipelines to the two Multiplex instances. The Multiplex must be in the same region as the
   * Channel.
   */
  multiplexId?: string;
  /** The program name of the Multiplex program that the encoder is providing output to. */
  programName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiplexProgramChannelDestinationSettingsSchema: Schema<MultiplexProgramChannelDestinationSettings> =
  s.object<MultiplexProgramChannelDestinationSettings>(
    {
      multiplexId: s.optional(s.string()),
      programName: s.optional(s.string()),
      _keysMap: {
        multiplexId: "MultiplexId",
        programName: "ProgramName",
      },
    },
    { additionalProperties: s.json() },
  );
