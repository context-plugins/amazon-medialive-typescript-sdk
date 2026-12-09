import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { includeFecSchema, type IncludeFec } from "./include-fec.js";

export type FecOutputSettings = {
  /**
   * Parameter D from SMPTE 2022-1. The height of the FEC protection matrix. The number of transport
   * stream packets per column error correction packet. Must be between 4 and 20, inclusive.
   */
  columnDepth?: number;
  /** Enables column only or column and row based FEC */
  includeFec?: IncludeFec;
  /**
   * Parameter L from SMPTE 2022-1. The width of the FEC protection matrix. Must be between 1 and
   * 20, inclusive. If only Column FEC is used, then larger values increase robustness. If Row FEC
   * is used, then this is the number of transport stream packets per row error correction packet,
   * and the value must be between 4 and 20, inclusive, if includeFec is columnAndRow. If includeFec
   * is column, this value must be 1 to 20, inclusive.
   */
  rowLength?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fecOutputSettingsSchema: Schema<FecOutputSettings> = s.object<FecOutputSettings>(
  {
    columnDepth: s.optional(s.int()),
    includeFec: s.optional(s.lazy(() => includeFecSchema)),
    rowLength: s.optional(s.int()),
    _keysMap: {
      columnDepth: "ColumnDepth",
      includeFec: "IncludeFec",
      rowLength: "RowLength",
    },
  },
  { additionalProperties: s.json() },
);
