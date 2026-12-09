import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sdiSourceSummarySchema, type SdiSourceSummary } from "./sdi-source-summary.js";

export type ListSdiSourcesResponse = {
  nextToken?: string;
  sdiSources?: SdiSourceSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSdiSourcesResponseSchema: Schema<ListSdiSourcesResponse> = s.object<ListSdiSourcesResponse>(
  {
    nextToken: s.optional(s.string()),
    sdiSources: s.optional(s.array(s.lazy(() => sdiSourceSummarySchema))),
    _keysMap: {
      nextToken: "NextToken",
      sdiSources: "SdiSources",
    },
  },
  { additionalProperties: s.json() },
);
