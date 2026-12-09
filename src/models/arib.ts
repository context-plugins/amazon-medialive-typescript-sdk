import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** When set to enabled, uses ARIB-compliant field muxing and removes video descriptor. */
export const Arib = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type Arib = (typeof Arib)[keyof typeof Arib] | (string & {});

export const aribSchema: EnumSchema<Arib> = s.enumOf<Arib>(Arib);
