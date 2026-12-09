import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Applies only to Dolby E. Enter the program ID (according to the metadata in the audio) of the
 * Dolby E program to extract from the specified track. One program extracted per audio selector. To
 * select multiple programs, create multiple selectors with the same Track and different Program
 * numbers. “All channels” means to ignore the program IDs and include all the channels in this
 * selector; useful if metadata is known to be incorrect.
 */
export const ProgramSelection = {
  AllChannels: "ALL_CHANNELS",
  Program1: "PROGRAM_1",
  Program2: "PROGRAM_2",
  Program3: "PROGRAM_3",
  Program4: "PROGRAM_4",
  Program5: "PROGRAM_5",
  Program6: "PROGRAM_6",
  Program7: "PROGRAM_7",
  Program8: "PROGRAM_8",
} as const;
export type ProgramSelection = (typeof ProgramSelection)[keyof typeof ProgramSelection] | (string & {});

export const programSelectionSchema: EnumSchema<ProgramSelection> =
  s.enumOf<ProgramSelection>(ProgramSelection);
