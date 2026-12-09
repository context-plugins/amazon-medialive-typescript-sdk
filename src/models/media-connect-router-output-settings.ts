import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mediaConnectRouterContainerSettingsSchema,
  type MediaConnectRouterContainerSettings,
} from "./media-connect-router-container-settings.js";
import {
  mediaConnectRouterOutputConnectionMapSchema,
  type MediaConnectRouterOutputConnectionMap,
} from "./media-connect-router-output-connection-map.js";
import { outputLocationRefSchema, type OutputLocationRef } from "./output-location-ref.js";

export type MediaConnectRouterOutputSettings = {
  connectedRouterInputs?: MediaConnectRouterOutputConnectionMap;
  containerSettings: MediaConnectRouterContainerSettings;
  destination: OutputLocationRef;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaConnectRouterOutputSettingsSchema: Schema<MediaConnectRouterOutputSettings> =
  s.object<MediaConnectRouterOutputSettings>(
    {
      connectedRouterInputs: s.optional(s.lazy(() => mediaConnectRouterOutputConnectionMapSchema)),
      containerSettings: mediaConnectRouterContainerSettingsSchema,
      destination: outputLocationRefSchema,
      _keysMap: {
        connectedRouterInputs: "ConnectedRouterInputs",
        containerSettings: "ContainerSettings",
        destination: "Destination",
      },
    },
    { additionalProperties: s.json() },
  );
