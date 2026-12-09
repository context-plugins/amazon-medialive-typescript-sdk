import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * For use with encryptionType. The IV (Initialization Vector) is a 128-bit number used in
 * conjunction with the key for encrypting blocks. If this setting is "followsSegmentNumber", it
 * will cause the IV to change every segment (to match the segment number). If this is set to
 * "explicit", you must enter a constantIv value.
 */
export const IvSource = {
  Explicit: "EXPLICIT",
  FollowsSegmentNumber: "FOLLOWS_SEGMENT_NUMBER",
} as const;
export type IvSource = (typeof IvSource)[keyof typeof IvSource] | (string & {});

export const ivSourceSchema: EnumSchema<IvSource> = s.enumOf<IvSource>(IvSource);
