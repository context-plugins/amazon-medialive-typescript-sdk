import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  algorithmSrtListenerDecryptionRequestSchema,
  type AlgorithmSrtListenerDecryptionRequest,
} from "./algorithm-srt-listener-decryption-request.js";

export type SrtListenerDecryptionRequest = {
  /** Required. The decryption algorithm. */
  algorithm: AlgorithmSrtListenerDecryptionRequest;
  /** Required. The ARN for the secret in Secrets Manager that holds the passphrase. */
  passphraseSecretArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const srtListenerDecryptionRequestSchema: Schema<SrtListenerDecryptionRequest> =
  s.object<SrtListenerDecryptionRequest>(
    {
      algorithm: algorithmSrtListenerDecryptionRequestSchema,
      passphraseSecretArn: s.string(),
      _keysMap: {
        algorithm: "Algorithm",
        passphraseSecretArn: "PassphraseSecretArn",
      },
    },
    { additionalProperties: s.json() },
  );
