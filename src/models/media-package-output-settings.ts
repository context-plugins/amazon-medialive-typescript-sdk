import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mediaPackageV2DestinationSettingsSchema,
  type MediaPackageV2DestinationSettings,
} from "./media-package-v2-destination-settings.js";

export type MediaPackageOutputSettings = {
  mediaPackageV2DestinationSettings?: MediaPackageV2DestinationSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaPackageOutputSettingsSchema: Schema<MediaPackageOutputSettings> =
  s.object<MediaPackageOutputSettings>(
    {
      mediaPackageV2DestinationSettings: s.optional(s.lazy(() => mediaPackageV2DestinationSettingsSchema)),
      _keysMap: {
        mediaPackageV2DestinationSettings: "MediaPackageV2DestinationSettings",
      },
    },
    { additionalProperties: s.json() },
  );
