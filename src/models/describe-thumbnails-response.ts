import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { thumbnailDetailSchema, type ThumbnailDetail } from "./thumbnail-detail.js";

export type DescribeThumbnailsResponse = {
  thumbnailDetails?: ThumbnailDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeThumbnailsResponseSchema: Schema<DescribeThumbnailsResponse> =
  s.object<DescribeThumbnailsResponse>(
    {
      thumbnailDetails: s.optional(s.array(s.lazy(() => thumbnailDetailSchema))),
      _keysMap: {
        thumbnailDetails: "ThumbnailDetails",
      },
    },
    { additionalProperties: s.json() },
  );
