import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Allows the encoder to use a B-Frame as a reference frame as well. ENABLED: B-frames will also
 * serve as reference frames. DISABLED: B-frames won't be reference frames. Must be DISABLED if
 * resolution is greater than 1080p or when using tiled hevc encoding.
 */
export const GopBReferenceH265Settings = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type GopBReferenceH265Settings =
  | (typeof GopBReferenceH265Settings)[keyof typeof GopBReferenceH265Settings]
  | (string & {});

export const gopBReferenceH265SettingsSchema: EnumSchema<GopBReferenceH265Settings> =
  s.enumOf<GopBReferenceH265Settings>(GopBReferenceH265Settings);
