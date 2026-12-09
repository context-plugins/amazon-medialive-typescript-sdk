import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { multicastSourceSchema, type MulticastSource } from "./multicast-source.js";

export type MulticastSettings = {
  sources?: MulticastSource[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multicastSettingsSchema: Schema<MulticastSettings> = s.object<MulticastSettings>(
  {
    sources: s.optional(s.array(s.lazy(() => multicastSourceSchema))),
    _keysMap: {
      sources: "Sources",
    },
  },
  { additionalProperties: s.json() },
);
