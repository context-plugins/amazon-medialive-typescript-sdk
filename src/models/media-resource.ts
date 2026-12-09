import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mediaResourceNeighborSchema, type MediaResourceNeighbor } from "./media-resource-neighbor.js";

export type MediaResource = {
  destinations?: MediaResourceNeighbor[];
  /** The logical name of an AWS media resource. */
  name?: string;
  sources?: MediaResourceNeighbor[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaResourceSchema: Schema<MediaResource> = s.object<MediaResource>(
  {
    destinations: s.optional(s.array(s.lazy(() => mediaResourceNeighborSchema))),
    name: s.optional(s.string()),
    sources: s.optional(s.array(s.lazy(() => mediaResourceNeighborSchema))),
    _keysMap: {
      destinations: "Destinations",
      name: "Name",
      sources: "Sources",
    },
  },
  { additionalProperties: s.json() },
);
