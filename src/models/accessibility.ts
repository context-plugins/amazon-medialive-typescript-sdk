import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the caption track implements accessibility features such as written
 * descriptions of spoken dialog, music, and sounds. This signaling is added to HLS output group and
 * MediaPackage output group.
 */
export const Accessibility = {
  DoesNotImplementAccessibilityFeatures: "DOES_NOT_IMPLEMENT_ACCESSIBILITY_FEATURES",
  ImplementsAccessibilityFeatures: "IMPLEMENTS_ACCESSIBILITY_FEATURES",
} as const;
export type Accessibility = (typeof Accessibility)[keyof typeof Accessibility] | (string & {});

export const accessibilitySchema: EnumSchema<Accessibility> = s.enumOf<Accessibility>(Accessibility);
