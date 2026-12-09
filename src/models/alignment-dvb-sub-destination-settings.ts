import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If no explicit xPosition or yPosition is provided, setting alignment to centered will place the
 * captions at the bottom center of the output. Similarly, setting a left alignment will align
 * captions to the bottom left of the output. If x and y positions are given in conjunction with the
 * alignment parameter, the font will be justified (either left or centered) relative to those
 * coordinates. Selecting "smart" justification will left-justify live subtitles and center-justify
 * pre-recorded subtitles. This option is not valid for source captions that are STL or
 * 608/embedded. These source settings are
 */
export const AlignmentDvbSubDestinationSettings = {
  Centered: "CENTERED",
  Left: "LEFT",
  Smart: "SMART",
} as const;
export type AlignmentDvbSubDestinationSettings =
  | (typeof AlignmentDvbSubDestinationSettings)[keyof typeof AlignmentDvbSubDestinationSettings]
  | (string & {});

export const alignmentDvbSubDestinationSettingsSchema: EnumSchema<AlignmentDvbSubDestinationSettings> =
  s.enumOf<AlignmentDvbSubDestinationSettings>(AlignmentDvbSubDestinationSettings);
