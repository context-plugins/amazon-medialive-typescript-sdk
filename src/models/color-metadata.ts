import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Includes colorspace metadata in the output. */
export const ColorMetadata = {
  Ignore: "IGNORE",
  Insert: "INSERT",
} as const;
export type ColorMetadata = (typeof ColorMetadata)[keyof typeof ColorMetadata] | (string & {});

export const colorMetadataSchema: EnumSchema<ColorMetadata> = s.enumOf<ColorMetadata>(ColorMetadata);
