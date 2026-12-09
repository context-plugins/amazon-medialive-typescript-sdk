import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * This setting applies only when scan type is "interlaced." It controls whether coding is performed
 * on a field basis or on a frame basis. (When the video is progressive, the coding is always
 * performed on a frame basis.) enabled: Force MediaLive to code on a field basis, so that odd and
 * even sets of fields are coded separately. disabled: Code the two sets of fields separately (on a
 * field basis) or together (on a frame basis using PAFF), depending on what is most appropriate for
 * the content.
 */
export const ForceFieldPictures = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type ForceFieldPictures = (typeof ForceFieldPictures)[keyof typeof ForceFieldPictures] | (string & {});

export const forceFieldPicturesSchema: EnumSchema<ForceFieldPictures> =
  s.enumOf<ForceFieldPictures>(ForceFieldPictures);
