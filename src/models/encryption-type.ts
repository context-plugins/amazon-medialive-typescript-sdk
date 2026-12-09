import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Encryption configuration for MediaConnect router. When using SECRETS_MANAGER encryption, you must
 * provide the ARN of the secret used to encrypt data in transit. When using AUTOMATIC encryption, a
 * service-managed secret will be used instead.
 */
export const EncryptionType = {
  Automatic: "AUTOMATIC",
  SecretsManager: "SECRETS_MANAGER",
} as const;
export type EncryptionType = (typeof EncryptionType)[keyof typeof EncryptionType] | (string & {});

export const encryptionTypeSchema: EnumSchema<EncryptionType> = s.enumOf<EncryptionType>(EncryptionType);
