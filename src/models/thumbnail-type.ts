import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Thumbnail Type */
export const ThumbnailType = {
  Unspecified: "UNSPECIFIED",
  CurrentActive: "CURRENT_ACTIVE",
} as const;
export type ThumbnailType = (typeof ThumbnailType)[keyof typeof ThumbnailType] | (string & {});

export const thumbnailTypeSchema: EnumSchema<ThumbnailType> = s.enumOf<ThumbnailType>(ThumbnailType);
