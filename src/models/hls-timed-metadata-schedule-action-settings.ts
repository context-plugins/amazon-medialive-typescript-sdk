import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HlsTimedMetadataScheduleActionSettings = {
  /**
   * Enter a base64 string that contains one or more fully formed ID3 tags.See the ID3
   * specification: http://id3.org/id3v2.4.0-structure
   */
  id3: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hlsTimedMetadataScheduleActionSettingsSchema: Schema<HlsTimedMetadataScheduleActionSettings> =
  s.object<HlsTimedMetadataScheduleActionSettings>(
    {
      id3: s.string(),
      _keysMap: {
        id3: "Id3",
      },
    },
    { additionalProperties: s.json() },
  );
