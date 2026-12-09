import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to temporal, output files are stored in non-persistent memory for faster reading and
 * writing.
 */
export const MediaStoreStorageClass = {
  Temporal: "TEMPORAL",
} as const;
export type MediaStoreStorageClass =
  | (typeof MediaStoreStorageClass)[keyof typeof MediaStoreStorageClass]
  | (string & {});

export const mediaStoreStorageClassSchema: EnumSchema<MediaStoreStorageClass> =
  s.enumOf<MediaStoreStorageClass>(MediaStoreStorageClass);
