import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { multiplexSchema, type Multiplex } from "./multiplex.js";

export type CreateMultiplexResponse = {
  multiplex?: Multiplex;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMultiplexResponseSchema: Schema<CreateMultiplexResponse> =
  s.object<CreateMultiplexResponse>(
    {
      multiplex: s.optional(s.lazy(() => multiplexSchema)),
      _keysMap: {
        multiplex: "Multiplex",
      },
    },
    { additionalProperties: s.json() },
  );
