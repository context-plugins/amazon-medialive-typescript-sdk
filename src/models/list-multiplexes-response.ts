import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { multiplexSummarySchema, type MultiplexSummary } from "./multiplex-summary.js";

export type ListMultiplexesResponse = {
  /** List of multiplexes. */
  multiplexes?: MultiplexSummary[];
  /** Token for the next ListMultiplexes request. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMultiplexesResponseSchema: Schema<ListMultiplexesResponse> =
  s.object<ListMultiplexesResponse>(
    {
      multiplexes: s.optional(s.array(s.lazy(() => multiplexSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        multiplexes: "Multiplexes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
