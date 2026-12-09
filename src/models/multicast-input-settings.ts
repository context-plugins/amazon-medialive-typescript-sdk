import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MulticastInputSettings = {
  /** Optionally, a source ip address to filter by for Source-specific Multicast (SSM) */
  sourceIpAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multicastInputSettingsSchema: Schema<MulticastInputSettings> = s.object<MulticastInputSettings>(
  {
    sourceIpAddress: s.optional(s.string()),
    _keysMap: {
      sourceIpAddress: "SourceIpAddress",
    },
  },
  { additionalProperties: s.json() },
);
