import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Include this parameter only if you want to change the name of the SdiSource. Specify a name that
 * is unique in the AWS account. We recommend you assign a name that describes the source, for
 * example curling-cameraA. Names are case-sensitive.
 */
export const ModeProdSdiSourcesRequestUpdateSdiSource = {
  Quadrant: "QUADRANT",
  Interleave: "INTERLEAVE",
} as const;
export type ModeProdSdiSourcesRequestUpdateSdiSource =
  | (typeof ModeProdSdiSourcesRequestUpdateSdiSource)[keyof typeof ModeProdSdiSourcesRequestUpdateSdiSource]
  | (string & {});

export const modeProdSdiSourcesRequestUpdateSdiSourceSchema: EnumSchema<ModeProdSdiSourcesRequestUpdateSdiSource> =
  s.enumOf<ModeProdSdiSourcesRequestUpdateSdiSource>(ModeProdSdiSourcesRequestUpdateSdiSource);
