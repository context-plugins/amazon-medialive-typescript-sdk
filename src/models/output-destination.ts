import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mediaConnectRouterOutputDestinationSettingsSchema,
  type MediaConnectRouterOutputDestinationSettings,
} from "./media-connect-router-output-destination-settings.js";
import {
  mediaPackageOutputDestinationSettingsSchema,
  type MediaPackageOutputDestinationSettings,
} from "./media-package-output-destination-settings.js";
import {
  multiplexProgramChannelDestinationSettingsSchema,
  type MultiplexProgramChannelDestinationSettings,
} from "./multiplex-program-channel-destination-settings.js";
import {
  outputDestinationSettingsSchema,
  type OutputDestinationSettings,
} from "./output-destination-settings.js";
import {
  srtOutputDestinationSettingsSchema,
  type SrtOutputDestinationSettings,
} from "./srt-output-destination-settings.js";

export type OutputDestination = {
  /** User-specified id. This is used in an output group or an output. */
  id?: string;
  /** Destination settings for a MediaPackage output; one destination for both encoders. */
  mediaPackageSettings?: MediaPackageOutputDestinationSettings[];
  multiplexSettings?: MultiplexProgramChannelDestinationSettings;
  /** Destination settings for a standard output; one destination for each redundant encoder. */
  settings?: OutputDestinationSettings[];
  /** SRT settings for an SRT output; one destination for each redundant encoder. */
  srtSettings?: SrtOutputDestinationSettings[];
  /**
   * Optional assignment of an output to a logical interface on the Node. Only applies to on
   * premises channels.
   */
  logicalInterfaceNames?: string[];
  /**
   * Destination settings for a MediaConnect Router output; one destination for each redundant
   * encoder.
   */
  mediaConnectRouterSettings?: MediaConnectRouterOutputDestinationSettings[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputDestinationSchema: Schema<OutputDestination> = s.object<OutputDestination>(
  {
    id: s.optional(s.string()),
    mediaPackageSettings: s.optional(s.array(s.lazy(() => mediaPackageOutputDestinationSettingsSchema))),
    multiplexSettings: s.optional(s.lazy(() => multiplexProgramChannelDestinationSettingsSchema)),
    settings: s.optional(s.array(s.lazy(() => outputDestinationSettingsSchema))),
    srtSettings: s.optional(s.array(s.lazy(() => srtOutputDestinationSettingsSchema))),
    logicalInterfaceNames: s.optional(s.array(s.string())),
    mediaConnectRouterSettings: s.optional(
      s.array(s.lazy(() => mediaConnectRouterOutputDestinationSettingsSchema)),
    ),
    _keysMap: {
      id: "Id",
      mediaPackageSettings: "MediaPackageSettings",
      multiplexSettings: "MultiplexSettings",
      settings: "Settings",
      srtSettings: "SrtSettings",
      logicalInterfaceNames: "LogicalInterfaceNames",
      mediaConnectRouterSettings: "MediaConnectRouterSettings",
    },
  },
  { additionalProperties: s.json() },
);
