import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to ignore, Segment Descriptors with noRegionalBlackoutFlag set to 0 will no longer
 * trigger blackouts or Ad Avail slates
 */
export const NoRegionalBlackoutFlag = {
  Follow: "FOLLOW",
  Ignore: "IGNORE",
} as const;
export type NoRegionalBlackoutFlag =
  | (typeof NoRegionalBlackoutFlag)[keyof typeof NoRegionalBlackoutFlag]
  | (string & {});

export const noRegionalBlackoutFlagSchema: EnumSchema<NoRegionalBlackoutFlag> =
  s.enumOf<NoRegionalBlackoutFlag>(NoRegionalBlackoutFlag);
