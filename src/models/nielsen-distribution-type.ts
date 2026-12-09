import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose the distribution types that you want to assign to the watermarks: - PROGRAM_CONTENT -
 * FINAL_DISTRIBUTOR
 */
export const NielsenDistributionType = {
  FinalDistributor: "FINAL_DISTRIBUTOR",
  ProgramContent: "PROGRAM_CONTENT",
} as const;
export type NielsenDistributionType =
  | (typeof NielsenDistributionType)[keyof typeof NielsenDistributionType]
  | (string & {});

export const nielsenDistributionTypeSchema: EnumSchema<NielsenDistributionType> =
  s.enumOf<NielsenDistributionType>(NielsenDistributionType);
