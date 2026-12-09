import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Encryption configuration for MediaConnect router. When using SECRETS_MANAGER encryption, you must
 * provide the ARN of the secret used to encrypt data in transit. When using AUTOMATIC encryption, a
 * service-managed secret will be used instead.
 */
export const EncryptionTypeMediaConnectRouterOutputDestinationSettings = {
  Automatic: "AUTOMATIC",
  SecretsManager: "SECRETS_MANAGER",
} as const;
export type EncryptionTypeMediaConnectRouterOutputDestinationSettings =
  | (typeof EncryptionTypeMediaConnectRouterOutputDestinationSettings)[keyof typeof EncryptionTypeMediaConnectRouterOutputDestinationSettings]
  | (string & {});

export const encryptionTypeMediaConnectRouterOutputDestinationSettingsSchema: EnumSchema<EncryptionTypeMediaConnectRouterOutputDestinationSettings> =
  s.enumOf<EncryptionTypeMediaConnectRouterOutputDestinationSettings>(
    EncryptionTypeMediaConnectRouterOutputDestinationSettings,
  );
