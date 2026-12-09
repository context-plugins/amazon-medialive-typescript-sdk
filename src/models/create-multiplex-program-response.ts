import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { multiplexProgramSchema, type MultiplexProgram } from "./multiplex-program.js";

export type CreateMultiplexProgramResponse = {
  multiplexProgram?: MultiplexProgram;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMultiplexProgramResponseSchema: Schema<CreateMultiplexProgramResponse> =
  s.object<CreateMultiplexProgramResponse>(
    {
      multiplexProgram: s.optional(s.lazy(() => multiplexProgramSchema)),
      _keysMap: {
        multiplexProgram: "MultiplexProgram",
      },
    },
    { additionalProperties: s.json() },
  );
