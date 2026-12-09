import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  algorithmSrtCallerDecryptionSchema,
  type AlgorithmSrtCallerDecryption,
} from "./algorithm-srt-caller-decryption.js";

export type SrtCallerDecryption = {
  /** The algorithm used to encrypt content. */
  algorithm?: AlgorithmSrtCallerDecryption;
  /**
   * The ARN for the secret in Secrets Manager. Someone in your organization must create a secret
   * and provide you with its ARN. The secret holds the passphrase that MediaLive uses to decrypt
   * the source content.
   */
  passphraseSecretArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const srtCallerDecryptionSchema: Schema<SrtCallerDecryption> = s.object<SrtCallerDecryption>(
  {
    algorithm: s.optional(s.lazy(() => algorithmSrtCallerDecryptionSchema)),
    passphraseSecretArn: s.optional(s.string()),
    _keysMap: {
      algorithm: "Algorithm",
      passphraseSecretArn: "PassphraseSecretArn",
    },
  },
  { additionalProperties: s.json() },
);
