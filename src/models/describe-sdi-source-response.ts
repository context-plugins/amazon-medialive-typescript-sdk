import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sdiSourceSchema, type SdiSource } from "./sdi-source.js";

export type DescribeSdiSourceResponse = {
  sdiSource?: SdiSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSdiSourceResponseSchema: Schema<DescribeSdiSourceResponse> =
  s.object<DescribeSdiSourceResponse>(
    {
      sdiSource: s.optional(s.lazy(() => sdiSourceSchema)),
      _keysMap: {
        sdiSource: "SdiSource",
      },
    },
    { additionalProperties: s.json() },
  );
