import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether MediaPackage should set this output as the auto-select rendition in the HLS
 * manifest. YES means this must be the auto-select. NO means this should never be the auto-select.
 * OMIT means MediaPackage decides what to set on this rendition. When you consider all the
 * renditions, follow these guidelines. You can set zero or one renditions to YES. You can set zero
 * or more renditions to NO, but you can't set all renditions to NO. You can set zero, some, or all
 * to OMIT.
 */
export const HlsAutoSelect = {
  No: "NO",
  Omit: "OMIT",
  Yes: "YES",
} as const;
export type HlsAutoSelect = (typeof HlsAutoSelect)[keyof typeof HlsAutoSelect] | (string & {});

export const hlsAutoSelectSchema: EnumSchema<HlsAutoSelect> = s.enumOf<HlsAutoSelect>(HlsAutoSelect);
