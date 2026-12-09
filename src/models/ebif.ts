import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** If set to passthrough, passes any EBIF data from the input source to this output. */
export const Ebif = {
  None: "NONE",
  Passthrough: "PASSTHROUGH",
} as const;
export type Ebif = (typeof Ebif)[keyof typeof Ebif] | (string & {});

export const ebifSchema: EnumSchema<Ebif> = s.enumOf<Ebif>(Ebif);
