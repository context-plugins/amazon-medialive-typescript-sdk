import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contentTypeSchema, type ContentType } from "./content-type.js";

export type DescribeInputDeviceThumbnailResponse = {
  /** The binary data for the thumbnail that the Link device has most recently sent to MediaLive. */
  body?: string;
  /** Specifies the media type of the thumbnail. */
  contentType?: ContentType;
  /** The length of the content. */
  contentLength?: number;
  /** The unique, cacheable version of this thumbnail. */
  eTag?: string;
  /** The date and time the thumbnail was last updated at the device. */
  lastModified?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInputDeviceThumbnailResponseSchema: Schema<DescribeInputDeviceThumbnailResponse> =
  s.object<DescribeInputDeviceThumbnailResponse>(
    {
      body: s.optional(s.string()),
      contentType: s.optional(s.lazy(() => contentTypeSchema)),
      contentLength: s.optional(s.int()),
      eTag: s.optional(s.string()),
      lastModified: s.optional(s.dateTime()),
      _keysMap: {
        body: "Body",
        contentType: "ContentType",
        contentLength: "ContentLength",
        eTag: "ETag",
        lastModified: "LastModified",
      },
    },
    { additionalProperties: s.json() },
  );
