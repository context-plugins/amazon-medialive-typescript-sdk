import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates if the gopSize is specified in frames or seconds. If seconds the system will convert
 * the gopSize into a frame count at run time.
 */
export const GopSizeUnitsVariantWrysmi = {
  Frames: "FRAMES",
  Seconds: "SECONDS",
} as const;
export type GopSizeUnitsVariantWrysmi =
  | (typeof GopSizeUnitsVariantWrysmi)[keyof typeof GopSizeUnitsVariantWrysmi]
  | (string & {});

export const gopSizeUnitsVariantWrysmiSchema: EnumSchema<GopSizeUnitsVariantWrysmi> =
  s.enumOf<GopSizeUnitsVariantWrysmi>(GopSizeUnitsVariantWrysmi);
