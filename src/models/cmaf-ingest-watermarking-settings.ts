import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cmafIngestAbWatermarkerIrdetoSettingsSchema,
  type CmafIngestAbWatermarkerIrdetoSettings,
} from "./cmaf-ingest-ab-watermarker-irdeto-settings.js";

export type CmafIngestWatermarkingSettings = {
  cmafIngestAbWatermarkerIrdetoSettings?: CmafIngestAbWatermarkerIrdetoSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cmafIngestWatermarkingSettingsSchema: Schema<CmafIngestWatermarkingSettings> =
  s.object<CmafIngestWatermarkingSettings>(
    {
      cmafIngestAbWatermarkerIrdetoSettings: s.optional(
        s.lazy(() => cmafIngestAbWatermarkerIrdetoSettingsSchema),
      ),
      _keysMap: {
        cmafIngestAbWatermarkerIrdetoSettings: "CmafIngestAbWatermarkerIrdetoSettings",
      },
    },
    { additionalProperties: s.json() },
  );
