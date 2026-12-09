import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  multiplexContainerSettingsSchema,
  type MultiplexContainerSettings,
} from "./multiplex-container-settings.js";
import { outputLocationRefSchema, type OutputLocationRef } from "./output-location-ref.js";

export type MultiplexOutputSettings = {
  destination: OutputLocationRef;
  containerSettings?: MultiplexContainerSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiplexOutputSettingsSchema: Schema<MultiplexOutputSettings> =
  s.object<MultiplexOutputSettings>(
    {
      destination: outputLocationRefSchema,
      containerSettings: s.optional(s.lazy(() => multiplexContainerSettingsSchema)),
      _keysMap: {
        destination: "Destination",
        containerSettings: "ContainerSettings",
      },
    },
    { additionalProperties: s.json() },
  );
