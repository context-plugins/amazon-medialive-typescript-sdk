import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  multiplexMediaConnectOutputDestinationSettingsSchema,
  type MultiplexMediaConnectOutputDestinationSettings,
} from "./multiplex-media-connect-output-destination-settings.js";

export type MultiplexOutputDestination = {
  mediaConnectSettings?: MultiplexMediaConnectOutputDestinationSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiplexOutputDestinationSchema: Schema<MultiplexOutputDestination> =
  s.object<MultiplexOutputDestination>(
    {
      mediaConnectSettings: s.optional(s.lazy(() => multiplexMediaConnectOutputDestinationSettingsSchema)),
      _keysMap: {
        mediaConnectSettings: "MediaConnectSettings",
      },
    },
    { additionalProperties: s.json() },
  );
