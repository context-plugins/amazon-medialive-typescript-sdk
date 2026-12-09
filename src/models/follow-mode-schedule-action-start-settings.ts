import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { followPointSchema, type FollowPoint } from "./follow-point.js";

export type FollowModeScheduleActionStartSettings = {
  /**
   * Identifies whether this action starts relative to the start or relative to the end of the
   * reference action.
   */
  followPoint: FollowPoint;
  /** The action name of another action that this one refers to. */
  referenceActionName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const followModeScheduleActionStartSettingsSchema: Schema<FollowModeScheduleActionStartSettings> =
  s.object<FollowModeScheduleActionStartSettings>(
    {
      followPoint: followPointSchema,
      referenceActionName: s.string(),
      _keysMap: {
        followPoint: "FollowPoint",
        referenceActionName: "ReferenceActionName",
      },
    },
    { additionalProperties: s.json() },
  );
