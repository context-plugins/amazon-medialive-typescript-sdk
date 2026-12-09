import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Configures how MediaLive transforms the video picture to match the output frame. Use
 * STRETCH_TO_OUTPUT to stretch the video to fill the output frame. The video might get distorted.
 * Use DEFAULT to insert pillar boxes or letter boxes around the video to fill the output frame. The
 * video won't get distorted. Use SMART_CROP to enable the smart crop feature that uses the
 * Elemental Inference service to crop the frame using AI - see the MediaLive User Guide for more
 * information.
 */
export const ScalingBehavior = {
  Default: "DEFAULT",
  StretchToOutput: "STRETCH_TO_OUTPUT",
  SmartCrop: "SMART_CROP",
} as const;
export type ScalingBehavior = (typeof ScalingBehavior)[keyof typeof ScalingBehavior] | (string & {});

export const scalingBehaviorSchema: EnumSchema<ScalingBehavior> = s.enumOf<ScalingBehavior>(ScalingBehavior);
