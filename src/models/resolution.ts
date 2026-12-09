import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Maximum CDI input resolution */
export const Resolution = {
  Sd: "SD",
  Hd: "HD",
  Fhd: "FHD",
  Uhd: "UHD",
} as const;
export type Resolution = (typeof Resolution)[keyof typeof Resolution] | (string & {});

export const resolutionSchema: EnumSchema<Resolution> = s.enumOf<Resolution>(Resolution);
