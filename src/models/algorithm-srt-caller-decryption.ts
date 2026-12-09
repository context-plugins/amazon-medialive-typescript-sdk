import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The algorithm used to encrypt content. */
export const AlgorithmSrtCallerDecryption = {
  Aes128: "AES128",
  Aes192: "AES192",
  Aes256: "AES256",
} as const;
export type AlgorithmSrtCallerDecryption =
  | (typeof AlgorithmSrtCallerDecryption)[keyof typeof AlgorithmSrtCallerDecryption]
  | (string & {});

export const algorithmSrtCallerDecryptionSchema: EnumSchema<AlgorithmSrtCallerDecryption> =
  s.enumOf<AlgorithmSrtCallerDecryption>(AlgorithmSrtCallerDecryption);
