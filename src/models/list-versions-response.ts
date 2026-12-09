import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelEngineVersionResponseSchema,
  type ChannelEngineVersionResponse,
} from "./channel-engine-version-response.js";

export type ListVersionsResponse = {
  /** List of engine versions that are available for this AWS account. */
  versions?: ChannelEngineVersionResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listVersionsResponseSchema: Schema<ListVersionsResponse> = s.object<ListVersionsResponse>(
  {
    versions: s.optional(s.array(s.lazy(() => channelEngineVersionResponseSchema))),
    _keysMap: {
      versions: "Versions",
    },
  },
  { additionalProperties: s.json() },
);
