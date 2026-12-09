import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EncryptionTypeVariantFjtjmn = {
  Automatic: "AUTOMATIC",
  SecretsManager: "SECRETS_MANAGER",
} as const;
export type EncryptionTypeVariantFjtjmn =
  | (typeof EncryptionTypeVariantFjtjmn)[keyof typeof EncryptionTypeVariantFjtjmn]
  | (string & {});

export const encryptionTypeVariantFjtjmnSchema: EnumSchema<EncryptionTypeVariantFjtjmn> =
  s.enumOf<EncryptionTypeVariantFjtjmn>(EncryptionTypeVariantFjtjmn);
