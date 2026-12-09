import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Applies only if the type is QUAD. The mode for handling the quad-link signal QUADRANT or
 * INTERLEAVE.
 */
export const ModeQuadrant = {
  Quadrant: "QUADRANT",
  Interleave: "INTERLEAVE",
} as const;
export type ModeQuadrant = (typeof ModeQuadrant)[keyof typeof ModeQuadrant] | (string & {});

export const modeQuadrantSchema: EnumSchema<ModeQuadrant> = s.enumOf<ModeQuadrant>(ModeQuadrant);
