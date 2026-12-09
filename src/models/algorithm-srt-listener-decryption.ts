import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The algorithm used to decrypt content. */
export const AlgorithmSrtListenerDecryption = {
  Aes128: "AES128",
  Aes192: "AES192",
  Aes256: "AES256",
} as const;
export type AlgorithmSrtListenerDecryption =
  | (typeof AlgorithmSrtListenerDecryption)[keyof typeof AlgorithmSrtListenerDecryption]
  | (string & {});

export const algorithmSrtListenerDecryptionSchema: EnumSchema<AlgorithmSrtListenerDecryption> =
  s.enumOf<AlgorithmSrtListenerDecryption>(AlgorithmSrtListenerDecryption);
