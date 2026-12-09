import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Input resolution, categorized coarsely */
export const ResolutionInputSpecification = {
  Sd: "SD",
  Hd: "HD",
  Uhd: "UHD",
} as const;
export type ResolutionInputSpecification =
  | (typeof ResolutionInputSpecification)[keyof typeof ResolutionInputSpecification]
  | (string & {});

export const resolutionInputSpecificationSchema: EnumSchema<ResolutionInputSpecification> =
  s.enumOf<ResolutionInputSpecification>(ResolutionInputSpecification);
