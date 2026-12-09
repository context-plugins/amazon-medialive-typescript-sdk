import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enables column only or column and row based FEC */
export const IncludeFec = {
  Column: "COLUMN",
  ColumnAndRow: "COLUMN_AND_ROW",
} as const;
export type IncludeFec = (typeof IncludeFec)[keyof typeof IncludeFec] | (string & {});

export const includeFecSchema: EnumSchema<IncludeFec> = s.enumOf<IncludeFec>(IncludeFec);
