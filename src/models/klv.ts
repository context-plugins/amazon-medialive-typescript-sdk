import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** If set to passthrough, passes any KLV data from the input source to this output. */
export const Klv = {
  None: "NONE",
  Passthrough: "PASSTHROUGH",
} as const;
export type Klv = (typeof Klv)[keyof typeof Klv] | (string & {});

export const klvSchema: EnumSchema<Klv> = s.enumOf<Klv>(Klv);
