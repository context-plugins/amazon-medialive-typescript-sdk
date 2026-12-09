import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to whenPossible, input DD+ audio will be passed through if it is present on the input.
 * This detection is dynamic over the life of the transcode. Inputs that alternate between DD+ and
 * non-DD+ content will have a consistent DD+ output as the system alternates between passthrough
 * and encoding.
 */
export const PassthroughControl = {
  NoPassthrough: "NO_PASSTHROUGH",
  WhenPossible: "WHEN_POSSIBLE",
} as const;
export type PassthroughControl = (typeof PassthroughControl)[keyof typeof PassthroughControl] | (string & {});

export const passthroughControlSchema: EnumSchema<PassthroughControl> =
  s.enumOf<PassthroughControl>(PassthroughControl);
