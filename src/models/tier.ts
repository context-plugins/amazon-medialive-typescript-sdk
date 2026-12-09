import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** H.265 Tier. */
export const Tier = {
  High: "HIGH",
  Main: "MAIN",
} as const;
export type Tier = (typeof Tier)[keyof typeof Tier] | (string & {});

export const tierSchema: EnumSchema<Tier> = s.enumOf<Tier>(Tier);
