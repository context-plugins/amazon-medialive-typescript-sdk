import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { h265PackagingTypeSchema, type H265PackagingType } from "./h265-packaging-type.js";
import { hlsSettingsSchema, type HlsSettings } from "./hls-settings.js";

export type HlsOutputSettings = {
  /**
   * Only applicable when this output is referencing an H.265 video description. Specifies whether
   * MP4 segments should be packaged as HEV1 or HVC1.
   */
  h265PackagingType?: H265PackagingType;
  hlsSettings: HlsSettings;
  /**
   * String concatenated to the end of the destination filename. Accepts \"Format
   * Identifiers\":#formatIdentifierParameters.
   */
  nameModifier?: string;
  /** String concatenated to end of segment filenames. */
  segmentModifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hlsOutputSettingsSchema: Schema<HlsOutputSettings> = s.object<HlsOutputSettings>(
  {
    h265PackagingType: s.optional(s.lazy(() => h265PackagingTypeSchema)),
    hlsSettings: hlsSettingsSchema,
    nameModifier: s.optional(s.string()),
    segmentModifier: s.optional(s.string()),
    _keysMap: {
      h265PackagingType: "H265PackagingType",
      hlsSettings: "HlsSettings",
      nameModifier: "NameModifier",
      segmentModifier: "SegmentModifier",
    },
  },
  { additionalProperties: s.json() },
);
