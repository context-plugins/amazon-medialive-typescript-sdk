import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sdiSourceSchema, type SdiSource } from "./sdi-source.js";

export type UpdateSdiSourceResponse = {
  sdiSource?: SdiSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSdiSourceResponseSchema: Schema<UpdateSdiSourceResponse> =
  s.object<UpdateSdiSourceResponse>(
    {
      sdiSource: s.optional(s.lazy(() => sdiSourceSchema)),
      _keysMap: {
        sdiSource: "SdiSource",
      },
    },
    { additionalProperties: s.json() },
  );
