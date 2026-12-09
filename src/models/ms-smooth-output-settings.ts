import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { h265PackagingTypeSchema, type H265PackagingType } from "./h265-packaging-type.js";

export type MsSmoothOutputSettings = {
  /**
   * Only applicable when this output is referencing an H.265 video description. Specifies whether
   * MP4 segments should be packaged as HEV1 or HVC1.
   */
  h265PackagingType?: H265PackagingType;
  /**
   * String concatenated to the end of the destination filename. Required for multiple outputs of
   * the same type.
   */
  nameModifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const msSmoothOutputSettingsSchema: Schema<MsSmoothOutputSettings> = s.object<MsSmoothOutputSettings>(
  {
    h265PackagingType: s.optional(s.lazy(() => h265PackagingTypeSchema)),
    nameModifier: s.optional(s.string()),
    _keysMap: {
      h265PackagingType: "H265PackagingType",
      nameModifier: "NameModifier",
    },
  },
  { additionalProperties: s.json() },
);
