import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hlsAkamaiSettingsSchema, type HlsAkamaiSettings } from "./hls-akamai-settings.js";
import { hlsBasicPutSettingsSchema, type HlsBasicPutSettings } from "./hls-basic-put-settings.js";
import { hlsMediaStoreSettingsSchema, type HlsMediaStoreSettings } from "./hls-media-store-settings.js";
import { hlsS3SettingsSchema, type HlsS3Settings } from "./hls-s3-settings.js";
import { hlsWebdavSettingsSchema, type HlsWebdavSettings } from "./hls-webdav-settings.js";

export type HlsCdnSettings = {
  hlsAkamaiSettings?: HlsAkamaiSettings;
  hlsBasicPutSettings?: HlsBasicPutSettings;
  hlsMediaStoreSettings?: HlsMediaStoreSettings;
  hlsS3Settings?: HlsS3Settings;
  hlsWebdavSettings?: HlsWebdavSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hlsCdnSettingsSchema: Schema<HlsCdnSettings> = s.object<HlsCdnSettings>(
  {
    hlsAkamaiSettings: s.optional(s.lazy(() => hlsAkamaiSettingsSchema)),
    hlsBasicPutSettings: s.optional(s.lazy(() => hlsBasicPutSettingsSchema)),
    hlsMediaStoreSettings: s.optional(s.lazy(() => hlsMediaStoreSettingsSchema)),
    hlsS3Settings: s.optional(s.lazy(() => hlsS3SettingsSchema)),
    hlsWebdavSettings: s.optional(s.lazy(() => hlsWebdavSettingsSchema)),
    _keysMap: {
      hlsAkamaiSettings: "HlsAkamaiSettings",
      hlsBasicPutSettings: "HlsBasicPutSettings",
      hlsMediaStoreSettings: "HlsMediaStoreSettings",
      hlsS3Settings: "HlsS3Settings",
      hlsWebdavSettings: "HlsWebdavSettings",
    },
  },
  { additionalProperties: s.json() },
);
