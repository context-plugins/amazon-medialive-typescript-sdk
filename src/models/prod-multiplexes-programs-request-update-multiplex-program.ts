import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  multiplexProgramSettingsSchema,
  type MultiplexProgramSettings,
} from "./multiplex-program-settings.js";

export type ProdMultiplexesProgramsRequestUpdateMultiplexProgram = {
  multiplexProgramSettings?: MultiplexProgramSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodMultiplexesProgramsRequestUpdateMultiplexProgramSchema: Schema<ProdMultiplexesProgramsRequestUpdateMultiplexProgram> =
  s.object<ProdMultiplexesProgramsRequestUpdateMultiplexProgram>(
    {
      multiplexProgramSettings: s.optional(s.lazy(() => multiplexProgramSettingsSchema)),
      _keysMap: {
        multiplexProgramSettings: "MultiplexProgramSettings",
      },
    },
    { additionalProperties: s.json() },
  );
