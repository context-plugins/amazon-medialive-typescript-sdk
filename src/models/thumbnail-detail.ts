import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { thumbnailSchema, type Thumbnail } from "./thumbnail.js";

export type ThumbnailDetail = {
  /** Pipeline ID */
  pipelineId?: string;
  /** thumbnails of a single pipeline */
  thumbnails?: Thumbnail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thumbnailDetailSchema: Schema<ThumbnailDetail> = s.object<ThumbnailDetail>(
  {
    pipelineId: s.optional(s.string()),
    thumbnails: s.optional(s.array(s.lazy(() => thumbnailSchema))),
    _keysMap: {
      pipelineId: "PipelineId",
      thumbnails: "Thumbnails",
    },
  },
  { additionalProperties: s.json() },
);
