import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mediaPackageV2GroupSettingsSchema,
  type MediaPackageV2GroupSettings,
} from "./media-package-v2-group-settings.js";
import { outputLocationRefSchema, type OutputLocationRef } from "./output-location-ref.js";

export type MediaPackageGroupSettings = {
  destination: OutputLocationRef;
  mediapackageV2GroupSettings?: MediaPackageV2GroupSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaPackageGroupSettingsSchema: Schema<MediaPackageGroupSettings> =
  s.object<MediaPackageGroupSettings>(
    {
      destination: outputLocationRefSchema,
      mediapackageV2GroupSettings: s.optional(s.lazy(() => mediaPackageV2GroupSettingsSchema)),
      _keysMap: {
        destination: "Destination",
        mediapackageV2GroupSettings: "MediapackageV2GroupSettings",
      },
    },
    { additionalProperties: s.json() },
  );
