import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies font outline color. This option is not valid for source captions that are either
 * 608/embedded or teletext. These source settings are already pre-defined by the caption stream.
 * All burn-in and DVB-Sub font settings must match.
 */
export const OutlineColor = {
  Black: "BLACK",
  Blue: "BLUE",
  Green: "GREEN",
  Red: "RED",
  White: "WHITE",
  Yellow: "YELLOW",
} as const;
export type OutlineColor = (typeof OutlineColor)[keyof typeof OutlineColor] | (string & {});

export const outlineColorSchema: EnumSchema<OutlineColor> = s.enumOf<OutlineColor>(OutlineColor);
