import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Selects the perceptual noise filter strength. Strength 1 (perceptual lite) is the recommended
 * default and adds approximately 30% of an AVC encode of compute on the highest rendition. Strength
 * 2 adds approximately 60% of an AVC encode of compute and can introduce slight softening on noisy
 * content.
 */
export const Strength = {
  Strength1: "STRENGTH_1",
  Strength2: "STRENGTH_2",
} as const;
export type Strength = (typeof Strength)[keyof typeof Strength] | (string & {});

export const strengthSchema: EnumSchema<Strength> = s.enumOf<Strength>(Strength);
