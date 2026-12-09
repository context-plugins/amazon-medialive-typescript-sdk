import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Identifies whether this action starts relative to the start or relative to the end of the
 * reference action.
 */
export const FollowPoint = {
  End: "END",
  Start: "START",
} as const;
export type FollowPoint = (typeof FollowPoint)[keyof typeof FollowPoint] | (string & {});

export const followPointSchema: EnumSchema<FollowPoint> = s.enumOf<FollowPoint>(FollowPoint);
