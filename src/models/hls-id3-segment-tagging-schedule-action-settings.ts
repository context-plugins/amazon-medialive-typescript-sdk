import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HlsId3SegmentTaggingScheduleActionSettings = {
  /**
   * Complete this parameter if you want to specify only the metadata, not the entire frame.
   * MediaLive will insert the metadata in a TXXX frame. Enter the value as plain text. You can
   * include standard MediaLive variable data such as the current segment number.
   */
  tag?: string;
  /**
   * Complete this parameter if you want to specify the entire ID3 metadata. Enter a base64 string
   * that contains one or more fully formed ID3 tags, according to the ID3 specification:
   * http://id3.org/id3v2.4.0-structure
   */
  id3?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hlsId3SegmentTaggingScheduleActionSettingsSchema: Schema<HlsId3SegmentTaggingScheduleActionSettings> =
  s.object<HlsId3SegmentTaggingScheduleActionSettings>(
    {
      tag: s.optional(s.string()),
      id3: s.optional(s.string()),
      _keysMap: {
        tag: "Tag",
        id3: "Id3",
      },
    },
    { additionalProperties: s.json() },
  );
