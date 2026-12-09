import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Configures the sharpening control, which is available when the bandwidth reduction filter is
 * enabled. This control sharpens edges and contours, which produces a specific artistic effect that
 * you might want. We recommend that you test each of the values (including DISABLED) to observe the
 * sharpening effect on the content.
 */
export const PostFilterSharpening = {
  Disabled: "DISABLED",
  Sharpening1: "SHARPENING_1",
  Sharpening2: "SHARPENING_2",
  Sharpening3: "SHARPENING_3",
} as const;
export type PostFilterSharpening =
  | (typeof PostFilterSharpening)[keyof typeof PostFilterSharpening]
  | (string & {});

export const postFilterSharpeningSchema: EnumSchema<PostFilterSharpening> =
  s.enumOf<PostFilterSharpening>(PostFilterSharpening);
