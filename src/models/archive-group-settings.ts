import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { archiveCdnSettingsSchema, type ArchiveCdnSettings } from "./archive-cdn-settings.js";
import { outputLocationRefSchema, type OutputLocationRef } from "./output-location-ref.js";

export type ArchiveGroupSettings = {
  archiveCdnSettings?: ArchiveCdnSettings;
  destination: OutputLocationRef;
  /** Number of seconds to write to archive file before closing and starting a new one. */
  rolloverInterval?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const archiveGroupSettingsSchema: Schema<ArchiveGroupSettings> = s.object<ArchiveGroupSettings>(
  {
    archiveCdnSettings: s.optional(s.lazy(() => archiveCdnSettingsSchema)),
    destination: outputLocationRefSchema,
    rolloverInterval: s.optional(s.int()),
    _keysMap: {
      archiveCdnSettings: "ArchiveCdnSettings",
      destination: "Destination",
      rolloverInterval: "RolloverInterval",
    },
  },
  { additionalProperties: s.json() },
);
