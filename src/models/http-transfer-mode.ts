import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether or not to use chunked transfer encoding to Akamai. User should contact Akamai to
 * enable this feature.
 */
export const HttpTransferMode = {
  Chunked: "CHUNKED",
  NonChunked: "NON_CHUNKED",
} as const;
export type HttpTransferMode = (typeof HttpTransferMode)[keyof typeof HttpTransferMode] | (string & {});

export const httpTransferModeSchema: EnumSchema<HttpTransferMode> =
  s.enumOf<HttpTransferMode>(HttpTransferMode);
