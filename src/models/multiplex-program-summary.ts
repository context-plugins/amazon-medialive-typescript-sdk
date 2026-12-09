import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MultiplexProgramSummary = {
  /** The MediaLive Channel associated with the program. */
  channelId?: string;
  /** The name of the multiplex program. */
  programName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiplexProgramSummarySchema: Schema<MultiplexProgramSummary> =
  s.object<MultiplexProgramSummary>(
    {
      channelId: s.optional(s.string()),
      programName: s.optional(s.string()),
      _keysMap: {
        channelId: "ChannelId",
        programName: "ProgramName",
      },
    },
    { additionalProperties: s.json() },
  );
