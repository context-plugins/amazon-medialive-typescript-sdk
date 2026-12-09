import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type (direction) of the input device transfer. */
export const TransferType = {
  Outgoing: "OUTGOING",
  Incoming: "INCOMING",
} as const;
export type TransferType = (typeof TransferType)[keyof typeof TransferType] | (string & {});

export const transferTypeSchema: EnumSchema<TransferType> = s.enumOf<TransferType>(TransferType);
