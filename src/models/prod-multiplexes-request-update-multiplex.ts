import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  multiplexProgramPacketIdentifiersMapSchema,
  type MultiplexProgramPacketIdentifiersMap,
} from "./multiplex-program-packet-identifiers-map.js";
import { multiplexSettingsSchema, type MultiplexSettings } from "./multiplex-settings.js";

export type ProdMultiplexesRequestUpdateMultiplex = {
  multiplexSettings?: MultiplexSettings;
  /** Name of the multiplex. */
  name?: string;
  packetIdentifiersMapping?: Record<string, MultiplexProgramPacketIdentifiersMap>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodMultiplexesRequestUpdateMultiplexSchema: Schema<ProdMultiplexesRequestUpdateMultiplex> =
  s.object<ProdMultiplexesRequestUpdateMultiplex>(
    {
      multiplexSettings: s.optional(s.lazy(() => multiplexSettingsSchema)),
      name: s.optional(s.string()),
      packetIdentifiersMapping: s.optional(
        s.record(
          s.string(),
          s.lazy(() => multiplexProgramPacketIdentifiersMapSchema),
        ),
      ),
      _keysMap: {
        multiplexSettings: "MultiplexSettings",
        name: "Name",
        packetIdentifiersMapping: "PacketIdentifiersMapping",
      },
    },
    { additionalProperties: s.json() },
  );
