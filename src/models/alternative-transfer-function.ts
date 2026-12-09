import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether or not EML should insert an Alternative Transfer Function SEI message to support
 * backwards compatibility with non-HDR decoders and displays.
 */
export const AlternativeTransferFunction = {
  Insert: "INSERT",
  Omit: "OMIT",
} as const;
export type AlternativeTransferFunction =
  | (typeof AlternativeTransferFunction)[keyof typeof AlternativeTransferFunction]
  | (string & {});

export const alternativeTransferFunctionSchema: EnumSchema<AlternativeTransferFunction> =
  s.enumOf<AlternativeTransferFunction>(AlternativeTransferFunction);
