import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionTypeSchema, type EncryptionType } from "./encryption-type.js";

export type MediaConnectRouterOutputDestinationSettings = {
  /**
   * Encryption configuration for MediaConnect router. When using SECRETS_MANAGER encryption, you
   * must provide the ARN of the secret used to encrypt data in transit. When using AUTOMATIC
   * encryption, a service-managed secret will be used instead.
   */
  encryptionType?: EncryptionType;
  /**
   * ARN of the secret used to encrypt this input. Used only with the SECRETS_MANAGER encryption
   * type.
   */
  secretArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaConnectRouterOutputDestinationSettingsSchema: Schema<MediaConnectRouterOutputDestinationSettings> =
  s.object<MediaConnectRouterOutputDestinationSettings>(
    {
      encryptionType: s.optional(s.lazy(() => encryptionTypeSchema)),
      secretArn: s.optional(s.string()),
      _keysMap: {
        encryptionType: "EncryptionType",
        secretArn: "SecretArn",
      },
    },
    { additionalProperties: s.json() },
  );
