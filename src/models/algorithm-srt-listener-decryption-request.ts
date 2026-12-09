import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Required. The decryption algorithm. */
export const AlgorithmSrtListenerDecryptionRequest = {
  Aes128: "AES128",
  Aes192: "AES192",
  Aes256: "AES256",
} as const;
export type AlgorithmSrtListenerDecryptionRequest =
  | (typeof AlgorithmSrtListenerDecryptionRequest)[keyof typeof AlgorithmSrtListenerDecryptionRequest]
  | (string & {});

export const algorithmSrtListenerDecryptionRequestSchema: EnumSchema<AlgorithmSrtListenerDecryptionRequest> =
  s.enumOf<AlgorithmSrtListenerDecryptionRequest>(AlgorithmSrtListenerDecryptionRequest);
