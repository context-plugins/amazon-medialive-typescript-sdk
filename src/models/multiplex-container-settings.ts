import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { multiplexM2TsSettingsSchema, type MultiplexM2TsSettings } from "./multiplex-m2-ts-settings.js";

export type MultiplexContainerSettings = {
  multiplexM2TsSettings?: MultiplexM2TsSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiplexContainerSettingsSchema: Schema<MultiplexContainerSettings> =
  s.object<MultiplexContainerSettings>(
    {
      multiplexM2TsSettings: s.optional(s.lazy(() => multiplexM2TsSettingsSchema)),
      _keysMap: {
        multiplexM2TsSettings: "MultiplexM2tsSettings",
      },
    },
    { additionalProperties: s.json() },
  );
