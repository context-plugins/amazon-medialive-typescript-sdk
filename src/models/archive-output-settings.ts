import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  archiveContainerSettingsSchema,
  type ArchiveContainerSettings,
} from "./archive-container-settings.js";

export type ArchiveOutputSettings = {
  containerSettings: ArchiveContainerSettings;
  /** Output file extension. If excluded, this will be auto-selected from the container type. */
  extension?: string;
  /**
   * String concatenated to the end of the destination filename. Required for multiple outputs of
   * the same type.
   */
  nameModifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const archiveOutputSettingsSchema: Schema<ArchiveOutputSettings> = s.object<ArchiveOutputSettings>(
  {
    containerSettings: archiveContainerSettingsSchema,
    extension: s.optional(s.string()),
    nameModifier: s.optional(s.string()),
    _keysMap: {
      containerSettings: "ContainerSettings",
      extension: "Extension",
      nameModifier: "NameModifier",
    },
  },
  { additionalProperties: s.json() },
);
