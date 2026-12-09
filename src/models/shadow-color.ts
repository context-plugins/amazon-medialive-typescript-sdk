import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the color of the shadow cast by the captions. All burn-in and DVB-Sub font settings
 * must match.
 */
export const ShadowColor = {
  Black: "BLACK",
  None: "NONE",
  White: "WHITE",
} as const;
export type ShadowColor = (typeof ShadowColor)[keyof typeof ShadowColor] | (string & {});

export const shadowColorSchema: EnumSchema<ShadowColor> = s.enumOf<ShadowColor>(ShadowColor);
