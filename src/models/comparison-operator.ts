import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ComparisonOperator = {
  GreaterThanOrEqualToThreshold: "GreaterThanOrEqualToThreshold",
  GreaterThanThreshold: "GreaterThanThreshold",
  LessThanThreshold: "LessThanThreshold",
  LessThanOrEqualToThreshold: "LessThanOrEqualToThreshold",
} as const;
export type ComparisonOperator = (typeof ComparisonOperator)[keyof typeof ComparisonOperator] | (string & {});

export const comparisonOperatorSchema: EnumSchema<ComparisonOperator> =
  s.enumOf<ComparisonOperator>(ComparisonOperator);
