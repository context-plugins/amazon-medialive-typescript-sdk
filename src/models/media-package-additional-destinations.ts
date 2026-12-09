import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outputLocationRefSchema, type OutputLocationRef } from "./output-location-ref.js";

export type MediaPackageAdditionalDestinations = {
  destination: OutputLocationRef;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaPackageAdditionalDestinationsSchema: Schema<MediaPackageAdditionalDestinations> =
  s.object<MediaPackageAdditionalDestinations>(
    {
      destination: outputLocationRefSchema,
      _keysMap: {
        destination: "Destination",
      },
    },
    { additionalProperties: s.json() },
  );
