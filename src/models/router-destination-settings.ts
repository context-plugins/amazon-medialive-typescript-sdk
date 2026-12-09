import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RouterDestinationSettings = {
  /** Availability Zone for this MediaConnect Router destination. */
  availabilityZoneName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerDestinationSettingsSchema: Schema<RouterDestinationSettings> =
  s.object<RouterDestinationSettings>(
    {
      availabilityZoneName: s.string(),
      _keysMap: {
        availabilityZoneName: "AvailabilityZoneName",
      },
    },
    { additionalProperties: s.json() },
  );
