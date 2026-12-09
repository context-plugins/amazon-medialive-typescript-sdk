import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modeProdSdiSourcesRequestUpdateSdiSourceSchema,
  type ModeProdSdiSourcesRequestUpdateSdiSource,
} from "./mode-prod-sdi-sources-request-update-sdi-source.js";
import {
  typeProdSdiSourcesRequestUpdateSdiSourceSchema,
  type TypeProdSdiSourcesRequestUpdateSdiSource,
} from "./type-prod-sdi-sources-request-update-sdi-source.js";

export type ProdSdiSourcesRequestUpdateSdiSource = {
  /**
   * Include this parameter only if you want to change the name of the SdiSource. Specify a name
   * that is unique in the AWS account. We recommend you assign a name that describes the source,
   * for example curling-cameraA. Names are case-sensitive.
   */
  mode?: ModeProdSdiSourcesRequestUpdateSdiSource;
  /**
   * Include this parameter only if you want to change the name of the SdiSource. Specify a name
   * that is unique in the AWS account. We recommend you assign a name that describes the source,
   * for example curling-cameraA. Names are case-sensitive.
   */
  name?: string;
  /**
   * Include this parameter only if you want to change the mode. Specify the type of the SDI source:
   * SINGLE: The source is a single-link source. QUAD: The source is one part of a quad-link source.
   */
  type?: TypeProdSdiSourcesRequestUpdateSdiSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodSdiSourcesRequestUpdateSdiSourceSchema: Schema<ProdSdiSourcesRequestUpdateSdiSource> =
  s.object<ProdSdiSourcesRequestUpdateSdiSource>(
    {
      mode: s.optional(s.lazy(() => modeProdSdiSourcesRequestUpdateSdiSourceSchema)),
      name: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeProdSdiSourcesRequestUpdateSdiSourceSchema)),
      _keysMap: {
        mode: "Mode",
        name: "Name",
        type: "Type",
      },
    },
    { additionalProperties: s.json() },
  );
