import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mediaPackageV2AbWatermarkerIrdetoSettingsSchema,
  type MediaPackageV2AbWatermarkerIrdetoSettings,
} from "./media-package-v2-ab-watermarker-irdeto-settings.js";

export type MediaPackageV2WatermarkingSettings = {
  mediaPackageV2AbWatermarkerIrdetoSettings?: MediaPackageV2AbWatermarkerIrdetoSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaPackageV2WatermarkingSettingsSchema: Schema<MediaPackageV2WatermarkingSettings> =
  s.object<MediaPackageV2WatermarkingSettings>(
    {
      mediaPackageV2AbWatermarkerIrdetoSettings: s.optional(
        s.lazy(() => mediaPackageV2AbWatermarkerIrdetoSettingsSchema),
      ),
      _keysMap: {
        mediaPackageV2AbWatermarkerIrdetoSettings: "MediaPackageV2AbWatermarkerIrdetoSettings",
      },
    },
    { additionalProperties: s.json() },
  );
