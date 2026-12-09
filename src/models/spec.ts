import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use MPEG-2 AAC audio instead of MPEG-4 AAC audio for raw or MPEG-2 Transport Stream containers.
 */
export const Spec = {
  Mpeg2: "MPEG2",
  Mpeg4: "MPEG4",
} as const;
export type Spec = (typeof Spec)[keyof typeof Spec] | (string & {});

export const specSchema: EnumSchema<Spec> = s.enumOf<Spec>(Spec);
