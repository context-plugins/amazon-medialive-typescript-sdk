import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * SCTE-35 control. Option "none" indicates that a SCTE-35 marker will not be inserted, nor will an
 * IDR be inserted at the SCTE-35 cue point, nor will the segment be segmented. Option
 * "scte35WithoutIdr" indicates that a SCTE-35 marker will be inserted to indicate the cue point,
 * but MediaLive will not insert an IDR on that frame nor will it introduce a new segment boundary
 * there if it wasn't already going to be one (this option is required for use with downstream
 * multiview bitstream stitching workflows). Option "passthrough" indicates that a SCTE-35 marker
 * will be inserted to indicate the cue poin
 */
export const Scte35Control = {
  None: "NONE",
  Passthrough: "PASSTHROUGH",
  Scte35WithoutIdr: "SCTE_35_WITHOUT_IDR",
} as const;
export type Scte35Control = (typeof Scte35Control)[keyof typeof Scte35Control] | (string & {});

export const scte35ControlSchema: EnumSchema<Scte35Control> = s.enumOf<Scte35Control>(Scte35Control);
