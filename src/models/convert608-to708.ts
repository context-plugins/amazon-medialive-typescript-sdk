import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If upconvert, 608 data is both passed through via the "608 compatibility bytes" fields of the 708
 * wrapper as well as translated into 708. 708 data present in the source content will be discarded.
 */
export const Convert608To708 = {
  Disabled: "DISABLED",
  Upconvert: "UPCONVERT",
} as const;
export type Convert608To708 = (typeof Convert608To708)[keyof typeof Convert608To708] | (string & {});

export const convert608To708Schema: EnumSchema<Convert608To708> = s.enumOf<Convert608To708>(Convert608To708);
