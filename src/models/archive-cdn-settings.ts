import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { archiveS3SettingsSchema, type ArchiveS3Settings } from "./archive-s3-settings.js";

export type ArchiveCdnSettings = {
  archiveS3Settings?: ArchiveS3Settings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const archiveCdnSettingsSchema: Schema<ArchiveCdnSettings> = s.object<ArchiveCdnSettings>(
  {
    archiveS3Settings: s.optional(s.lazy(() => archiveS3SettingsSchema)),
    _keysMap: {
      archiveS3Settings: "ArchiveS3Settings",
    },
  },
  { additionalProperties: s.json() },
);
