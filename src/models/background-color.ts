import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the color of the rectangle behind the captions. All burn-in and DVB-Sub font settings
 * must match.
 */
export const BackgroundColor = {
  Black: "BLACK",
  None: "NONE",
  White: "WHITE",
} as const;
export type BackgroundColor = (typeof BackgroundColor)[keyof typeof BackgroundColor] | (string & {});

export const backgroundColorSchema: EnumSchema<BackgroundColor> = s.enumOf<BackgroundColor>(BackgroundColor);
