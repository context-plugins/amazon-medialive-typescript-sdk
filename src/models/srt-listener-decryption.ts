import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  algorithmSrtListenerDecryptionSchema,
  type AlgorithmSrtListenerDecryption,
} from "./algorithm-srt-listener-decryption.js";

export type SrtListenerDecryption = {
  /** The algorithm used to decrypt content. */
  algorithm: AlgorithmSrtListenerDecryption;
  /** The ARN for the secret in Secrets Manager that holds the passphrase for decryption. */
  passphraseSecretArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const srtListenerDecryptionSchema: Schema<SrtListenerDecryption> = s.object<SrtListenerDecryption>(
  {
    algorithm: algorithmSrtListenerDecryptionSchema,
    passphraseSecretArn: s.string(),
    _keysMap: {
      algorithm: "Algorithm",
      passphraseSecretArn: "PassphraseSecretArn",
    },
  },
  { additionalProperties: s.json() },
);
