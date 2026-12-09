import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Applies only if the type is QUAD. Specify the mode for handling the quad-link signal: QUADRANT or
 * INTERLEAVE.
 */
export const ModeProdSdiSourcesRequest = {
  Quadrant: "QUADRANT",
  Interleave: "INTERLEAVE",
} as const;
export type ModeProdSdiSourcesRequest =
  | (typeof ModeProdSdiSourcesRequest)[keyof typeof ModeProdSdiSourcesRequest]
  | (string & {});

export const modeProdSdiSourcesRequestSchema: EnumSchema<ModeProdSdiSourcesRequest> =
  s.enumOf<ModeProdSdiSourcesRequest>(ModeProdSdiSourcesRequest);
