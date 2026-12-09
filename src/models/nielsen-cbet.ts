import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cbetStepasideSchema, type CbetStepaside } from "./cbet-stepaside.js";

export type NielsenCbet = {
  /** Enter the CBET check digits to use in the watermark. */
  cbetCheckDigitString: string;
  /**
   * Determines the method of CBET insertion mode when prior encoding is detected on the same layer.
   */
  cbetStepaside: CbetStepaside;
  /** Enter the CBET Source ID (CSID) to use in the watermark */
  csid: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nielsenCbetSchema: Schema<NielsenCbet> = s.object<NielsenCbet>(
  {
    cbetCheckDigitString: s.string(),
    cbetStepaside: cbetStepasideSchema,
    csid: s.string(),
    _keysMap: {
      cbetCheckDigitString: "CbetCheckDigitString",
      cbetStepaside: "CbetStepaside",
      csid: "Csid",
    },
  },
  { additionalProperties: s.json() },
);
