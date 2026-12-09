import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Identifies DVB DASH accessibility signaling in this captions output. Used in Microsoft Smooth
 * Streaming outputs to signal accessibility information to packagers.
 */
export const DvbDashAccessibilityCaptionDescription = {
  Dvbdash1VisuallyImpaired: "DVBDASH_1_VISUALLY_IMPAIRED",
  Dvbdash2HardOfHearing: "DVBDASH_2_HARD_OF_HEARING",
  Dvbdash3SupplementalCommentary: "DVBDASH_3_SUPPLEMENTAL_COMMENTARY",
  Dvbdash4DirectorsCommentary: "DVBDASH_4_DIRECTORS_COMMENTARY",
  Dvbdash5EducationalNotes: "DVBDASH_5_EDUCATIONAL_NOTES",
  Dvbdash6MainProgram: "DVBDASH_6_MAIN_PROGRAM",
  Dvbdash7CleanFeed: "DVBDASH_7_CLEAN_FEED",
} as const;
export type DvbDashAccessibilityCaptionDescription =
  | (typeof DvbDashAccessibilityCaptionDescription)[keyof typeof DvbDashAccessibilityCaptionDescription]
  | (string & {});

export const dvbDashAccessibilityCaptionDescriptionSchema: EnumSchema<DvbDashAccessibilityCaptionDescription> =
  s.enumOf<DvbDashAccessibilityCaptionDescription>(DvbDashAccessibilityCaptionDescription);
