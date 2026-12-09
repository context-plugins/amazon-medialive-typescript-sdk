import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { thumbnailTypeSchema, type ThumbnailType } from "./thumbnail-type.js";

export type Thumbnail = {
  /** The binary data for the latest thumbnail. */
  body?: string;
  /** The content type for the latest thumbnail. */
  contentType?: string;
  /** Thumbnail Type */
  thumbnailType?: ThumbnailType;
  /** Time stamp for the latest thumbnail. */
  timeStamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thumbnailSchema: Schema<Thumbnail> = s.object<Thumbnail>(
  {
    body: s.optional(s.string()),
    contentType: s.optional(s.string()),
    thumbnailType: s.optional(s.lazy(() => thumbnailTypeSchema)),
    timeStamp: s.optional(s.dateTime()),
    _keysMap: {
      body: "Body",
      contentType: "ContentType",
      thumbnailType: "ThumbnailType",
      timeStamp: "TimeStamp",
    },
  },
  { additionalProperties: s.json() },
);
