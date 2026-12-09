import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modeProdSdiSourcesRequestSchema,
  type ModeProdSdiSourcesRequest,
} from "./mode-prod-sdi-sources-request.js";
import {
  typeProdSdiSourcesRequestSchema,
  type TypeProdSdiSourcesRequest,
} from "./type-prod-sdi-sources-request.js";

export type ProdSdiSourcesRequest = {
  /**
   * Applies only if the type is QUAD. Specify the mode for handling the quad-link signal: QUADRANT
   * or INTERLEAVE.
   */
  mode?: ModeProdSdiSourcesRequest;
  /**
   * Specify a name that is unique in the AWS account. We recommend you assign a name that describes
   * the source, for example curling-cameraA. Names are case-sensitive.
   */
  name?: string;
  /**
   * An ID that you assign to a create request. This ID ensures idempotency when creating resources.
   */
  requestId?: string;
  /** A collection of key-value pairs. */
  tags?: Record<string, string>;
  /**
   * Specify the type of the SDI source: SINGLE: The source is a single-link source. QUAD: The
   * source is one part of a quad-link source.
   */
  type?: TypeProdSdiSourcesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodSdiSourcesRequestSchema: Schema<ProdSdiSourcesRequest> = s.object<ProdSdiSourcesRequest>(
  {
    mode: s.optional(s.lazy(() => modeProdSdiSourcesRequestSchema)),
    name: s.optional(s.string()),
    requestId: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    type: s.optional(s.lazy(() => typeProdSdiSourcesRequestSchema)),
    _keysMap: {
      mode: "Mode",
      name: "Name",
      requestId: "RequestId",
      tags: "Tags",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
