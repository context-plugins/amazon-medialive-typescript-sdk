import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to ignore, Segment Descriptors with webDeliveryAllowedFlag set to 0 will no longer
 * trigger blackouts or Ad Avail slates
 */
export const WebDeliveryAllowedFlag = {
  Follow: "FOLLOW",
  Ignore: "IGNORE",
} as const;
export type WebDeliveryAllowedFlag =
  | (typeof WebDeliveryAllowedFlag)[keyof typeof WebDeliveryAllowedFlag]
  | (string & {});

export const webDeliveryAllowedFlagSchema: EnumSchema<WebDeliveryAllowedFlag> =
  s.enumOf<WebDeliveryAllowedFlag>(WebDeliveryAllowedFlag);
