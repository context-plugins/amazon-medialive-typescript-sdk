import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The encryption level for the content. Valid values are AES128, AES192, AES256. You and the
 * downstream system should plan how to set this field because the values must not conflict with
 * each other.
 */
export const EncryptionTypeSrtOutputSettings = {
  Aes128: "AES128",
  Aes192: "AES192",
  Aes256: "AES256",
} as const;
export type EncryptionTypeSrtOutputSettings =
  | (typeof EncryptionTypeSrtOutputSettings)[keyof typeof EncryptionTypeSrtOutputSettings]
  | (string & {});

export const encryptionTypeSrtOutputSettingsSchema: EnumSchema<EncryptionTypeSrtOutputSettings> =
  s.enumOf<EncryptionTypeSrtOutputSettings>(EncryptionTypeSrtOutputSettings);
