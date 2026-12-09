import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sets the pixel aspect ratio for the encode. */
export const DisplayAspectRatio = {
  Displayratio16X9: "DISPLAYRATIO16X9",
  Displayratio4X3: "DISPLAYRATIO4X3",
} as const;
export type DisplayAspectRatio = (typeof DisplayAspectRatio)[keyof typeof DisplayAspectRatio] | (string & {});

export const displayAspectRatioSchema: EnumSchema<DisplayAspectRatio> =
  s.enumOf<DisplayAspectRatio>(DisplayAspectRatio);
