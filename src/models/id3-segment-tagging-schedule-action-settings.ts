import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Id3SegmentTaggingScheduleActionSettings = {
  /**
   * Complete this parameter if you want to specify the entire ID3 metadata. Enter a base64 string
   * that contains one or more fully formed ID3 tags, according to the ID3 specification:
   * http://id3.org/id3v2.4.0-structure
   */
  id3?: string;
  /**
   * Complete this parameter if you want to specify only the metadata, not the entire frame.
   * MediaLive will insert the metadata in a TXXX frame. Enter the value as plain text. You can
   * include standard MediaLive variable data such as the current segment number.
   */
  tag?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const id3SegmentTaggingScheduleActionSettingsSchema: Schema<Id3SegmentTaggingScheduleActionSettings> =
  s.object<Id3SegmentTaggingScheduleActionSettings>(
    {
      id3: s.optional(s.string()),
      tag: s.optional(s.string()),
      _keysMap: {
        id3: "Id3",
        tag: "Tag",
      },
    },
    { additionalProperties: s.json() },
  );
