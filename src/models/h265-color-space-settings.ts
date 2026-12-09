import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hdr10SettingsSchema, type Hdr10Settings } from "./hdr10-settings.js";

export type H265ColorSpaceSettings = {
  colorSpacePassthroughSettings?: Record<string, unknown>;
  dolbyVision81Settings?: Record<string, unknown>;
  hdr10Settings?: Hdr10Settings;
  rec601Settings?: Record<string, unknown>;
  rec709Settings?: Record<string, unknown>;
  hlg2020Settings?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const h265ColorSpaceSettingsSchema: Schema<H265ColorSpaceSettings> = s.object<H265ColorSpaceSettings>(
  {
    colorSpacePassthroughSettings: s.optional(s.record(s.string(), s.unknown())),
    dolbyVision81Settings: s.optional(s.record(s.string(), s.unknown())),
    hdr10Settings: s.optional(s.lazy(() => hdr10SettingsSchema)),
    rec601Settings: s.optional(s.record(s.string(), s.unknown())),
    rec709Settings: s.optional(s.record(s.string(), s.unknown())),
    hlg2020Settings: s.optional(s.record(s.string(), s.unknown())),
    _keysMap: {
      colorSpacePassthroughSettings: "ColorSpacePassthroughSettings",
      dolbyVision81Settings: "DolbyVision81Settings",
      hdr10Settings: "Hdr10Settings",
      rec601Settings: "Rec601Settings",
      rec709Settings: "Rec709Settings",
      hlg2020Settings: "Hlg2020Settings",
    },
  },
  { additionalProperties: s.json() },
);
