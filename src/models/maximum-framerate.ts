import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Maximum framerate, e.g. 'MAX_30_FPS' (Outputs only) */
export const MaximumFramerate = {
  Max30Fps: "MAX_30_FPS",
  Max60Fps: "MAX_60_FPS",
} as const;
export type MaximumFramerate = (typeof MaximumFramerate)[keyof typeof MaximumFramerate] | (string & {});

export const maximumFramerateSchema: EnumSchema<MaximumFramerate> =
  s.enumOf<MaximumFramerate>(MaximumFramerate);
