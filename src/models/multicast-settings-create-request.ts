import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  multicastSourceCreateRequestSchema,
  type MulticastSourceCreateRequest,
} from "./multicast-source-create-request.js";

export type MulticastSettingsCreateRequest = {
  sources?: MulticastSourceCreateRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multicastSettingsCreateRequestSchema: Schema<MulticastSettingsCreateRequest> =
  s.object<MulticastSettingsCreateRequest>(
    {
      sources: s.optional(s.array(s.lazy(() => multicastSourceCreateRequestSchema))),
      _keysMap: {
        sources: "Sources",
      },
    },
    { additionalProperties: s.json() },
  );
