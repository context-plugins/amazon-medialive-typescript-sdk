import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { m3U8SettingsSchema, type M3U8Settings } from "./m3-u8-settings.js";

export type StandardHlsSettings = {
  /**
   * List all the audio groups that are used with the video output stream. Input all the audio
   * GROUP-IDs that are associated to the video, separate by ','.
   */
  audioRenditionSets?: string;
  m3U8Settings: M3U8Settings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const standardHlsSettingsSchema: Schema<StandardHlsSettings> = s.object<StandardHlsSettings>(
  {
    audioRenditionSets: s.optional(s.string()),
    m3U8Settings: m3U8SettingsSchema,
    _keysMap: {
      audioRenditionSets: "AudioRenditionSets",
      m3U8Settings: "M3u8Settings",
    },
  },
  { additionalProperties: s.json() },
);
