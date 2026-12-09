import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enables the thumbnail feature. The feature generates thumbnails of the incoming video in each
 * pipeline in the channel. AUTO turns the feature on, DISABLE turns the feature off.
 */
export const StateThumbnailConfiguration = {
  Auto: "AUTO",
  Disabled: "DISABLED",
} as const;
export type StateThumbnailConfiguration =
  | (typeof StateThumbnailConfiguration)[keyof typeof StateThumbnailConfiguration]
  | (string & {});

export const stateThumbnailConfigurationSchema: EnumSchema<StateThumbnailConfiguration> =
  s.enumOf<StateThumbnailConfiguration>(StateThumbnailConfiguration);
