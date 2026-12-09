import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Certain pull input sources can be dynamic, meaning that they can have their URL's dynamically
 * changes during input switch actions. Presently, this functionality only works with MP4_FILE and
 * TS_FILE inputs.
 */
export const InputSourceType = {
  Static: "STATIC",
  Dynamic: "DYNAMIC",
} as const;
export type InputSourceType = (typeof InputSourceType)[keyof typeof InputSourceType] | (string & {});

export const inputSourceTypeSchema: EnumSchema<InputSourceType> = s.enumOf<InputSourceType>(InputSourceType);
