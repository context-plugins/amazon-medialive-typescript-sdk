import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProdInputsPartnersRequest = {
  /**
   * Unique identifier of the request to ensure the request is handled exactly once in case of
   * retries.
   */
  requestId?: string;
  /** A collection of key-value pairs. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodInputsPartnersRequestSchema: Schema<ProdInputsPartnersRequest> =
  s.object<ProdInputsPartnersRequest>(
    {
      requestId: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        requestId: "RequestId",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
