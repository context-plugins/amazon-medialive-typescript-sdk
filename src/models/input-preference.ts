import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Input preference when deciding which input to make active when a previously failed input has
 * recovered.
 */
export const InputPreference = {
  EqualInputPreference: "EQUAL_INPUT_PREFERENCE",
  PrimaryInputPreferred: "PRIMARY_INPUT_PREFERRED",
} as const;
export type InputPreference = (typeof InputPreference)[keyof typeof InputPreference] | (string & {});

export const inputPreferenceSchema: EnumSchema<InputPreference> = s.enumOf<InputPreference>(InputPreference);
