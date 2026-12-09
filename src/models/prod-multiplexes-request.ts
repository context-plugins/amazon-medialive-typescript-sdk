import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { multiplexSettingsSchema, type MultiplexSettings } from "./multiplex-settings.js";

export type ProdMultiplexesRequest = {
  /** A list of availability zones for the multiplex. You must specify exactly two. */
  availabilityZones: string[];
  multiplexSettings: MultiplexSettings;
  /** Name of multiplex. */
  name: string;
  /** Unique request ID. This prevents retries from creating multiple resources. */
  requestId: string;
  /** A collection of key-value pairs. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodMultiplexesRequestSchema: Schema<ProdMultiplexesRequest> = s.object<ProdMultiplexesRequest>(
  {
    availabilityZones: s.array(s.string()),
    multiplexSettings: multiplexSettingsSchema,
    name: s.string(),
    requestId: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      availabilityZones: "AvailabilityZones",
      multiplexSettings: "MultiplexSettings",
      name: "Name",
      requestId: "RequestId",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
