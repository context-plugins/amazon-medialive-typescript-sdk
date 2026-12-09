import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { multiplexSchema, type Multiplex } from "./multiplex.js";

export type UpdateMultiplexResponse = {
  multiplex?: Multiplex;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateMultiplexResponseSchema: Schema<UpdateMultiplexResponse> =
  s.object<UpdateMultiplexResponse>(
    {
      multiplex: s.optional(s.lazy(() => multiplexSchema)),
      _keysMap: {
        multiplex: "Multiplex",
      },
    },
    { additionalProperties: s.json() },
  );
