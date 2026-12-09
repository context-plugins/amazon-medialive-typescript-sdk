import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Documentation update needed */
export const GopBReference = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type GopBReference = (typeof GopBReference)[keyof typeof GopBReference] | (string & {});

export const gopBReferenceSchema: EnumSchema<GopBReference> = s.enumOf<GopBReference>(GopBReference);
