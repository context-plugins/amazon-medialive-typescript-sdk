import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls whether a fixed grid size will be used to generate the output subtitles bitmap. Only
 * applicable for Teletext inputs and DVB-Sub/Burn-in outputs.
 */
export const TeletextGridControl = {
  Fixed: "FIXED",
  Scaled: "SCALED",
} as const;
export type TeletextGridControl =
  | (typeof TeletextGridControl)[keyof typeof TeletextGridControl]
  | (string & {});

export const teletextGridControlSchema: EnumSchema<TeletextGridControl> =
  s.enumOf<TeletextGridControl>(TeletextGridControl);
