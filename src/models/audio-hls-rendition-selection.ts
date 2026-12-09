import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AudioHlsRenditionSelection = {
  /** Specifies the GROUP-ID in the #EXT-X-MEDIA tag of the target HLS audio rendition. */
  groupId: string;
  /** Specifies the NAME in the #EXT-X-MEDIA tag of the target HLS audio rendition. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioHlsRenditionSelectionSchema: Schema<AudioHlsRenditionSelection> =
  s.object<AudioHlsRenditionSelection>(
    {
      groupId: s.string(),
      name: s.string(),
      _keysMap: {
        groupId: "GroupId",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
