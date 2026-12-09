import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TreatMissingData = {
  NotBreaching: "notBreaching",
  Breaching: "breaching",
  Ignore: "ignore",
  Missing: "missing",
} as const;
export type TreatMissingData = (typeof TreatMissingData)[keyof typeof TreatMissingData] | (string & {});

export const treatMissingDataSchema: EnumSchema<TreatMissingData> =
  s.enumOf<TreatMissingData>(TreatMissingData);
