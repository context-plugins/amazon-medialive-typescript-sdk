import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MediaConnectRouterGroupSettings = {
  /** The names of the Availability Zones in which to write output to MediaConnect Router. */
  availabilityZones?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaConnectRouterGroupSettingsSchema: Schema<MediaConnectRouterGroupSettings> =
  s.object<MediaConnectRouterGroupSettings>(
    {
      availabilityZones: s.optional(s.array(s.string())),
      _keysMap: {
        availabilityZones: "AvailabilityZones",
      },
    },
    { additionalProperties: s.json() },
  );
