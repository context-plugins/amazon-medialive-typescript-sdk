import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If you specify a StopTimecode in an input (in order to clip the file), you can specify if you
 * want the clip to exclude (the default) or include the frame specified by the timecode.
 */
export const LastFrameClippingBehavior = {
  ExcludeLastFrame: "EXCLUDE_LAST_FRAME",
  IncludeLastFrame: "INCLUDE_LAST_FRAME",
} as const;
export type LastFrameClippingBehavior =
  | (typeof LastFrameClippingBehavior)[keyof typeof LastFrameClippingBehavior]
  | (string & {});

export const lastFrameClippingBehaviorSchema: EnumSchema<LastFrameClippingBehavior> =
  s.enumOf<LastFrameClippingBehavior>(LastFrameClippingBehavior);
