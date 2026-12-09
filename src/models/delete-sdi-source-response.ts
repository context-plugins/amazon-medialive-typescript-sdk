import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sdiSourceSchema, type SdiSource } from "./sdi-source.js";

export type DeleteSdiSourceResponse = {
  sdiSource?: SdiSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSdiSourceResponseSchema: Schema<DeleteSdiSourceResponse> =
  s.object<DeleteSdiSourceResponse>(
    {
      sdiSource: s.optional(s.lazy(() => sdiSourceSchema)),
      _keysMap: {
        sdiSource: "SdiSource",
      },
    },
    { additionalProperties: s.json() },
  );
