import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hdr10SettingsSchema, type Hdr10Settings } from "./hdr10-settings.js";

export type VideoSelectorColorSpaceSettings = {
  hdr10Settings?: Hdr10Settings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoSelectorColorSpaceSettingsSchema: Schema<VideoSelectorColorSpaceSettings> =
  s.object<VideoSelectorColorSpaceSettings>(
    {
      hdr10Settings: s.optional(s.lazy(() => hdr10SettingsSchema)),
      _keysMap: {
        hdr10Settings: "Hdr10Settings",
      },
    },
    { additionalProperties: s.json() },
  );
