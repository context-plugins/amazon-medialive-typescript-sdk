import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { algorithmAes128Schema, type AlgorithmAes128 } from "./algorithm-aes128.js";

export type SrtCallerDecryptionAwsElementalMediaLiveProdApi = {
  /** The algorithm used to encrypt content. */
  algorithm?: AlgorithmAes128;
  /**
   * The ARN for the secret in Secrets Manager. Someone in your organization must create a secret
   * and provide you with its ARN. The secret holds the passphrase that MediaLive uses to decrypt
   * the source content.
   */
  passphraseSecretArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const srtCallerDecryptionAwsElementalMediaLiveProdApiSchema: Schema<SrtCallerDecryptionAwsElementalMediaLiveProdApi> =
  s.object<SrtCallerDecryptionAwsElementalMediaLiveProdApi>(
    {
      algorithm: s.optional(s.lazy(() => algorithmAes128Schema)),
      passphraseSecretArn: s.optional(s.string()),
      _keysMap: {
        algorithm: "Algorithm",
        passphraseSecretArn: "PassphraseSecretArn",
      },
    },
    { additionalProperties: s.json() },
  );
