import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  multicastSourceUpdateRequestSchema,
  type MulticastSourceUpdateRequest,
} from "./multicast-source-update-request.js";

export type MulticastSettingsUpdateRequest = {
  sources?: MulticastSourceUpdateRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multicastSettingsUpdateRequestSchema: Schema<MulticastSettingsUpdateRequest> =
  s.object<MulticastSettingsUpdateRequest>(
    {
      sources: s.optional(s.array(s.lazy(() => multicastSourceUpdateRequestSchema))),
      _keysMap: {
        sources: "Sources",
      },
    },
    { additionalProperties: s.json() },
  );
