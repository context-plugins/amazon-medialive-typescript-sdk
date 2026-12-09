import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Statistic = {
  SampleCount: "SampleCount",
  Average: "Average",
  Sum: "Sum",
  Minimum: "Minimum",
  Maximum: "Maximum",
} as const;
export type Statistic = (typeof Statistic)[keyof typeof Statistic] | (string & {});

export const statisticSchema: EnumSchema<Statistic> = s.enumOf<Statistic>(Statistic);
