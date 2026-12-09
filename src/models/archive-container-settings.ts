import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { m2TsSettingsSchema, type M2TsSettings } from "./m2-ts-settings.js";

export type ArchiveContainerSettings = {
  m2TsSettings?: M2TsSettings;
  rawSettings?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const archiveContainerSettingsSchema: Schema<ArchiveContainerSettings> =
  s.object<ArchiveContainerSettings>(
    {
      m2TsSettings: s.optional(s.lazy(() => m2TsSettingsSchema)),
      rawSettings: s.optional(s.record(s.string(), s.unknown())),
      _keysMap: {
        m2TsSettings: "M2tsSettings",
        rawSettings: "RawSettings",
      },
    },
    { additionalProperties: s.json() },
  );
