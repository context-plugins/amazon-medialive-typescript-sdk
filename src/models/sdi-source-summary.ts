import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modeQuadrantSchema, type ModeQuadrant } from "./mode-quadrant.js";
import {
  stateIdleWithoutUpdatingSchema,
  type StateIdleWithoutUpdating,
} from "./state-idle-without-updating.js";
import { typeSingleSchema, type TypeSingle } from "./type-single.js";

export type SdiSourceSummary = {
  /** The ARN of this SdiSource. It is automatically assigned when the SdiSource is created. */
  arn?: string;
  /**
   * The ID of the SdiSource. Unique in the AWS account.The ID is the resource-id portion of the
   * ARN.
   */
  id?: string;
  /**
   * The list of inputs that are currently using this SDI source. This list will be empty if the
   * SdiSource has just been deleted.
   */
  inputs?: string[];
  /**
   * Applies only if the type is QUAD. The mode for handling the quad-link signal QUADRANT or
   * INTERLEAVE.
   */
  mode?: ModeQuadrant;
  /** The name of the SdiSource. */
  name?: string;
  /** Specifies whether the SDI source is attached to an SDI input (IN_USE) or not (IDLE). */
  state?: StateIdleWithoutUpdating;
  type?: TypeSingle;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sdiSourceSummarySchema: Schema<SdiSourceSummary> = s.object<SdiSourceSummary>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    inputs: s.optional(s.array(s.string())),
    mode: s.optional(s.lazy(() => modeQuadrantSchema)),
    name: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateIdleWithoutUpdatingSchema)),
    type: s.optional(s.lazy(() => typeSingleSchema)),
    _keysMap: {
      arn: "Arn",
      id: "Id",
      inputs: "Inputs",
      mode: "Mode",
      name: "Name",
      state: "State",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
