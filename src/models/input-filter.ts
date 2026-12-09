import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Turns on the filter for this input. MPEG-2 inputs have the deblocking filter enabled by default.
 * 1) auto - filtering will be applied depending on input type/quality 2) disabled - no filtering
 * will be applied to the input 3) forced - filtering will be applied regardless of input type
 */
export const InputFilter = {
  Auto: "AUTO",
  Disabled: "DISABLED",
  Forced: "FORCED",
} as const;
export type InputFilter = (typeof InputFilter)[keyof typeof InputFilter] | (string & {});

export const inputFilterSchema: EnumSchema<InputFilter> = s.enumOf<InputFilter>(InputFilter);
