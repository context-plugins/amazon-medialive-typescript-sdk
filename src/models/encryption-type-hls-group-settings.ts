import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Encrypts the segments with the given encryption scheme. Exclude this parameter if no encryption
 * is desired.
 */
export const EncryptionTypeHlsGroupSettings = {
  Aes128: "AES128",
  SampleAes: "SAMPLE_AES",
} as const;
export type EncryptionTypeHlsGroupSettings =
  | (typeof EncryptionTypeHlsGroupSettings)[keyof typeof EncryptionTypeHlsGroupSettings]
  | (string & {});

export const encryptionTypeHlsGroupSettingsSchema: EnumSchema<EncryptionTypeHlsGroupSettings> =
  s.enumOf<EncryptionTypeHlsGroupSettings>(EncryptionTypeHlsGroupSettings);
