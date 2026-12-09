import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  multiplexProgramSettingsSchema,
  type MultiplexProgramSettings,
} from "./multiplex-program-settings.js";

export type ProdMultiplexesProgramsRequest = {
  multiplexProgramSettings: MultiplexProgramSettings;
  /** Name of multiplex program. */
  programName: string;
  /** Unique request ID. This prevents retries from creating multiple resources. */
  requestId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodMultiplexesProgramsRequestSchema: Schema<ProdMultiplexesProgramsRequest> =
  s.object<ProdMultiplexesProgramsRequest>(
    {
      multiplexProgramSettings: multiplexProgramSettingsSchema,
      programName: s.string(),
      requestId: s.string(),
      _keysMap: {
        multiplexProgramSettings: "MultiplexProgramSettings",
        programName: "ProgramName",
        requestId: "RequestId",
      },
    },
    { additionalProperties: s.json() },
  );
