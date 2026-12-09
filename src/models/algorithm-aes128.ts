import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The algorithm used to encrypt content. */
export const AlgorithmAes128 = {
  Aes128: "AES128",
  Aes192: "AES192",
  Aes256: "AES256",
} as const;
export type AlgorithmAes128 = (typeof AlgorithmAes128)[keyof typeof AlgorithmAes128] | (string & {});

export const algorithmAes128Schema: EnumSchema<AlgorithmAes128> = s.enumOf<AlgorithmAes128>(AlgorithmAes128);
