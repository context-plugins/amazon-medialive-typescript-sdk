import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EncryptionTypeRouterInputSettings = {
  Automatic: "AUTOMATIC",
  SecretsManager: "SECRETS_MANAGER",
} as const;
export type EncryptionTypeRouterInputSettings =
  | (typeof EncryptionTypeRouterInputSettings)[keyof typeof EncryptionTypeRouterInputSettings]
  | (string & {});

export const encryptionTypeRouterInputSettingsSchema: EnumSchema<EncryptionTypeRouterInputSettings> =
  s.enumOf<EncryptionTypeRouterInputSettings>(EncryptionTypeRouterInputSettings);
