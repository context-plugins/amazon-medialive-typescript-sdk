import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates that AFD values will be written into the output stream. If afdSignaling is "auto", the
 * system will try to preserve the input AFD value (in cases where multiple AFD values are valid).
 * If set to "fixed", the AFD value will be the value configured in the fixedAfd parameter.
 */
export const AfdSignalingVariantOrslye = {
  Auto: "AUTO",
  Fixed: "FIXED",
  None: "NONE",
} as const;
export type AfdSignalingVariantOrslye =
  | (typeof AfdSignalingVariantOrslye)[keyof typeof AfdSignalingVariantOrslye]
  | (string & {});

export const afdSignalingVariantOrslyeSchema: EnumSchema<AfdSignalingVariantOrslye> =
  s.enumOf<AfdSignalingVariantOrslye>(AfdSignalingVariantOrslye);
