import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to followInput, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder
 * that supplied this audio data. If audio was not supplied from one of these streams, then the
 * static metadata settings will be used.
 */
export const MetadataControlEac3Settings = {
  FollowInput: "FOLLOW_INPUT",
  UseConfigured: "USE_CONFIGURED",
} as const;
export type MetadataControlEac3Settings =
  | (typeof MetadataControlEac3Settings)[keyof typeof MetadataControlEac3Settings]
  | (string & {});

export const metadataControlEac3SettingsSchema: EnumSchema<MetadataControlEac3Settings> =
  s.enumOf<MetadataControlEac3Settings>(MetadataControlEac3Settings);
