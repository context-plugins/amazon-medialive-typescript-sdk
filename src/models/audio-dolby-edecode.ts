import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { programSelectionSchema, type ProgramSelection } from "./program-selection.js";

export type AudioDolbyEDecode = {
  /**
   * Applies only to Dolby E. Enter the program ID (according to the metadata in the audio) of the
   * Dolby E program to extract from the specified track. One program extracted per audio selector.
   * To select multiple programs, create multiple selectors with the same Track and different
   * Program numbers. “All channels” means to ignore the program IDs and include all the channels in
   * this selector; useful if metadata is known to be incorrect.
   */
  programSelection: ProgramSelection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioDolbyEDecodeSchema: Schema<AudioDolbyEDecode> = s.object<AudioDolbyEDecode>(
  {
    programSelection: programSelectionSchema,
    _keysMap: {
      programSelection: "ProgramSelection",
    },
  },
  { additionalProperties: s.json() },
);
