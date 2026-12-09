import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { multiplexProgramSummarySchema, type MultiplexProgramSummary } from "./multiplex-program-summary.js";

export type ListMultiplexProgramsResponse = {
  /** List of multiplex programs. */
  multiplexPrograms?: MultiplexProgramSummary[];
  /** Token for the next ListMultiplexProgram request. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMultiplexProgramsResponseSchema: Schema<ListMultiplexProgramsResponse> =
  s.object<ListMultiplexProgramsResponse>(
    {
      multiplexPrograms: s.optional(s.array(s.lazy(() => multiplexProgramSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        multiplexPrograms: "MultiplexPrograms",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
