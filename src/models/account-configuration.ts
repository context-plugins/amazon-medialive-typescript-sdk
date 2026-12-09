import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountConfiguration = {
  /**
   * Specifies the KMS key to use for all features that use key encryption. Specify the ARN of a KMS
   * key that you have created. Or leave blank to use the key that MediaLive creates and manages for
   * you.
   */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountConfigurationSchema: Schema<AccountConfiguration> = s.object<AccountConfiguration>(
  {
    kmsKeyId: s.optional(s.string()),
    _keysMap: {
      kmsKeyId: "KmsKeyId",
    },
  },
  { additionalProperties: s.json() },
);
