import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type H264ColorSpaceSettings = {
  colorSpacePassthroughSettings?: Record<string, unknown>;
  rec601Settings?: Record<string, unknown>;
  rec709Settings?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const h264ColorSpaceSettingsSchema: Schema<H264ColorSpaceSettings> = s.object<H264ColorSpaceSettings>(
  {
    colorSpacePassthroughSettings: s.optional(s.record(s.string(), s.unknown())),
    rec601Settings: s.optional(s.record(s.string(), s.unknown())),
    rec709Settings: s.optional(s.record(s.string(), s.unknown())),
    _keysMap: {
      colorSpacePassthroughSettings: "ColorSpacePassthroughSettings",
      rec601Settings: "Rec601Settings",
      rec709Settings: "Rec709Settings",
    },
  },
  { additionalProperties: s.json() },
);
