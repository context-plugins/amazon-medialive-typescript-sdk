import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { signalMapSummarySchema, type SignalMapSummary } from "./signal-map-summary.js";

export type ListSignalMapsResponse = {
  /** A token used to retrieve the next set of results in paginated list responses. */
  nextToken?: string;
  signalMaps?: SignalMapSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSignalMapsResponseSchema: Schema<ListSignalMapsResponse> = s.object<ListSignalMapsResponse>(
  {
    nextToken: s.optional(s.string()),
    signalMaps: s.optional(s.array(s.lazy(() => signalMapSummarySchema))),
    _keysMap: {
      nextToken: "NextToken",
      signalMaps: "SignalMaps",
    },
  },
  { additionalProperties: s.json() },
);
