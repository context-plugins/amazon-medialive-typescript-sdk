import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the style information to include in the font data that is attached to the EBU-TT
 * captions. INCLUDE: Take the style information from the source captions and include that
 * information in the font data attached to the EBU-TT captions. This option is valid only if the
 * source captions are Embedded or Teletext. EXCLUDE: Set the font family to monospaced. Do not
 * include any other style information.
 */
export const StyleControl = {
  Exclude: "EXCLUDE",
  Include: "INCLUDE",
} as const;
export type StyleControl = (typeof StyleControl)[keyof typeof StyleControl] | (string & {});

export const styleControlSchema: EnumSchema<StyleControl> = s.enumOf<StyleControl>(StyleControl);
