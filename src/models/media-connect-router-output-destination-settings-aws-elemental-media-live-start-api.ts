import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encryptionTypeMediaConnectRouterOutputDestinationSettingsSchema,
  type EncryptionTypeMediaConnectRouterOutputDestinationSettings,
} from "./encryption-type-media-connect-router-output-destination-settings.js";

export type MediaConnectRouterOutputDestinationSettingsAwsElementalMediaLiveStartApi = {
  /**
   * Encryption configuration for MediaConnect router. When using SECRETS_MANAGER encryption, you
   * must provide the ARN of the secret used to encrypt data in transit. When using AUTOMATIC
   * encryption, a service-managed secret will be used instead.
   */
  encryptionType?: EncryptionTypeMediaConnectRouterOutputDestinationSettings;
  /**
   * ARN of the secret used to encrypt this input. Used only with the SECRETS_MANAGER encryption
   * type.
   */
  secretArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaConnectRouterOutputDestinationSettingsAwsElementalMediaLiveStartApiSchema: Schema<MediaConnectRouterOutputDestinationSettingsAwsElementalMediaLiveStartApi> =
  s.object<MediaConnectRouterOutputDestinationSettingsAwsElementalMediaLiveStartApi>(
    {
      encryptionType: s.optional(
        s.lazy(() => encryptionTypeMediaConnectRouterOutputDestinationSettingsSchema),
      ),
      secretArn: s.optional(s.string()),
      _keysMap: {
        encryptionType: "EncryptionType",
        secretArn: "SecretArn",
      },
    },
    { additionalProperties: s.json() },
  );
