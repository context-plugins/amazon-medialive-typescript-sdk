import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If you specified Auto as the configured input, specifies which of the sources is currently active
 * (SDI or HDMI).
 */
export const ActiveInput = {
  Hdmi: "HDMI",
  Sdi: "SDI",
} as const;
export type ActiveInput = (typeof ActiveInput)[keyof typeof ActiveInput] | (string & {});

export const activeInputSchema: EnumSchema<ActiveInput> = s.enumOf<ActiveInput>(ActiveInput);
